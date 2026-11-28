-- Public registration may request responder review, but cannot grant staff roles.
create table public.staff_access_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  requested_role public.app_role not null check (requested_role = 'RESPONDER'),
  status text not null default 'PENDING'
    check (status in ('PENDING', 'APPROVED', 'REJECTED')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles(id)
);

create unique index staff_access_one_pending_per_user_idx
  on public.staff_access_requests(user_id)
  where status = 'PENDING';
create index staff_access_requests_status_created_idx
  on public.staff_access_requests(status, created_at desc);

alter table public.staff_access_requests enable row level security;
revoke all on public.staff_access_requests from anon, authenticated;
grant select, insert on public.staff_access_requests to authenticated;

create policy "users read own staff access requests"
  on public.staff_access_requests for select to authenticated
  using (user_id = auth.uid());
create policy "admins read staff access requests"
  on public.staff_access_requests for select to authenticated
  using (public.is_admin());
create policy "users request responder access"
  on public.staff_access_requests for insert to authenticated
  with check (
    user_id = auth.uid()
    and requested_role = 'RESPONDER'
    and status = 'PENDING'
    and reviewed_at is null
    and reviewed_by is null
  );

-- Role metadata is used only to create a pending request. New profiles stay USER.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles(id, display_name, role)
  values (
    new.id,
    left(btrim(coalesce(new.raw_user_meta_data->>'display_name', '')), 100),
    'USER'
  )
  on conflict (id) do nothing;

  if new.raw_user_meta_data->>'requested_staff_role' = 'RESPONDER' then
    insert into public.staff_access_requests(user_id, requested_role)
    values (new.id, 'RESPONDER')
    on conflict do nothing;
  end if;

  return new;
end;
$$;

create or replace function public.review_staff_access_request(
  p_request_id uuid,
  p_reviewer_id uuid,
  p_approve boolean
)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  pending_request public.staff_access_requests%rowtype;
  next_status text;
begin
  if not exists (
    select 1 from public.profiles
    where id = p_reviewer_id and role = 'ADMIN'
  ) then
    raise exception 'Administrator review is required';
  end if;

  select * into pending_request
  from public.staff_access_requests
  where id = p_request_id
  for update;

  if not found or pending_request.status <> 'PENDING' then
    raise exception 'Pending staff access request not found';
  end if;

  next_status := case when p_approve then 'APPROVED' else 'REJECTED' end;

  update public.staff_access_requests
  set status = next_status,
      reviewed_at = now(),
      reviewed_by = p_reviewer_id
  where id = p_request_id;

  if p_approve then
    update public.profiles
    set role = pending_request.requested_role,
        updated_at = now()
    where id = pending_request.user_id
      and role = 'USER';

    if not found then
      raise exception 'Applicant is no longer an eligible user';
    end if;
  end if;

  insert into public.audit_events(
    actor_id, target_user_id, action, metadata
  )
  values (
    p_reviewer_id,
    pending_request.user_id,
    case when p_approve
      then 'RESPONDER_ACCESS_APPROVED'
      else 'RESPONDER_ACCESS_REJECTED'
    end,
    jsonb_build_object('request_id', p_request_id)
  );

  return next_status;
end;
$$;

revoke all on function public.review_staff_access_request(uuid, uuid, boolean)
  from public, anon, authenticated;
grant execute on function public.review_staff_access_request(uuid, uuid, boolean)
  to service_role;

-- SECURITY INVOKER preserves the caller's row-level policies; only aggregate
-- values leave the database, never case IDs, descriptions, contacts, or names.
create or replace function public.get_case_analytics(p_days integer default 7)
returns table (
  activity_day date,
  status public.case_status,
  severity text,
  total bigint
)
language sql
stable
security invoker
set search_path = public, pg_temp
as $$
  select
    requests.created_at::date,
    requests.status,
    requests.severity,
    count(*)::bigint
  from public.emergency_requests as requests
  where requests.created_at >= current_date
    - (least(greatest(coalesce(p_days, 7), 1), 30) - 1)
  group by requests.created_at::date, requests.status, requests.severity
  order by requests.created_at::date;
$$;

revoke all on function public.get_case_analytics(integer) from public, anon;
grant execute on function public.get_case_analytics(integer) to authenticated;
