-- Apply with Supabase SQL editor or Supabase CLI before deploying application code.
create extension if not exists pgcrypto;
create type public.app_role as enum ('USER','RESPONDER','ADMIN');
create type public.case_status as enum ('SUBMITTED','UNDER_REVIEW','VERIFIED','ASSIGNED','IN_PROGRESS','RESOLVED','CLOSED');

create table public.organizations (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 created_at timestamptz not null default now()
);
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text,
 role public.app_role not null default 'USER',
 organization_id uuid references public.organizations(id),
 mfa_enrolled boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table public.emergency_requests (
 id uuid primary key default gen_random_uuid(),
 reference text not null unique,
 user_id uuid references auth.users(id) on delete set null,
 organization_id uuid references public.organizations(id),
 assigned_to uuid references public.profiles(id),
 title text not null,
 description text not null,
 category text not null,
 severity text not null check (severity in ('LOW','MEDIUM','HIGH','CRITICAL')),
 suggested_severity text,
 location text,
 contact text,
 anonymous boolean not null default false,
 status public.case_status not null default 'SUBMITTED',
 ai_summary text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index emergency_owner_idx on public.emergency_requests(user_id, created_at desc);
create index emergency_assignee_idx on public.emergency_requests(assigned_to, status);
create index emergency_org_idx on public.emergency_requests(organization_id, status);

-- A new auth user can only become USER. Never accept role from signup metadata.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.profiles(id,display_name,role)
 values(new.id, coalesce(new.raw_user_meta_data->>'display_name',''), 'USER')
 on conflict (id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role in ('ADMIN','RESPONDER'));
$$;
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role='ADMIN');
$$;

alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.emergency_requests enable row level security;
create policy "read own profile or admin" on public.profiles for select to authenticated
 using (id=auth.uid() or public.is_admin());
create policy "admin manages profiles" on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "members see own organization" on public.organizations for select to authenticated
 using (exists(select 1 from public.profiles p where p.id=auth.uid() and p.organization_id=organizations.id));
create policy "users create own cases" on public.emergency_requests for insert to authenticated
 with check (user_id=auth.uid() and assigned_to is null and status='SUBMITTED' and organization_id is not distinct from (select p.organization_id from public.profiles p where p.id=auth.uid()));
create policy "users read own cases" on public.emergency_requests for select to authenticated
 using (user_id=auth.uid());
create policy "responders read assigned or unassigned org cases" on public.emergency_requests for select to authenticated
 using (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='ADMIN')
 or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='RESPONDER' and p.organization_id=emergency_requests.organization_id and (assigned_to is null or assigned_to=auth.uid())));
create policy "admins manage cases" on public.emergency_requests for all to authenticated
 using (public.is_admin()) with check (public.is_admin());
create policy "responders update assigned cases" on public.emergency_requests for update to authenticated
 using (assigned_to=auth.uid() and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='RESPONDER'))
 with check (assigned_to=auth.uid() and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='RESPONDER'));

-- Privilege grants are deliberately not exposed to normal clients.
revoke all on function public.is_admin() from public;
revoke all on function public.is_staff() from public;
grant execute on function public.is_admin(), public.is_staff() to authenticated;

-- Append-only security audit trail; only the trusted service role writes events.
create table public.audit_events (
 id uuid primary key default gen_random_uuid(),
 actor_id uuid references auth.users(id) on delete set null,
 target_user_id uuid references auth.users(id) on delete set null,
 case_id uuid references public.emergency_requests(id) on delete set null,
 action text not null,
 metadata jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);
create index audit_events_created_idx on public.audit_events(created_at desc);
create index audit_events_actor_idx on public.audit_events(actor_id,created_at desc);
alter table public.audit_events enable row level security;
create policy "admins read audit trail" on public.audit_events for select to authenticated using (public.is_admin());
revoke insert, update, delete on public.audit_events from anon, authenticated;
grant select on public.audit_events to authenticated;

create or replace function public.audit_case_changes()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.audit_events(actor_id,case_id,action,metadata)
 values(auth.uid(),coalesce(new.id,old.id),tg_op,jsonb_build_object('old_status',case when tg_op='INSERT' then null else old.status end,'new_status',case when tg_op='DELETE' then null else new.status end));
 if tg_op='DELETE' then return old; else return new; end if;
end; $$;
create trigger emergency_case_audit after insert or update or delete on public.emergency_requests
for each row execute procedure public.audit_case_changes();
