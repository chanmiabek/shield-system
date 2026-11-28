import { AuthForm } from '@/components/auth-form';
export const metadata = { title: 'Register' };
export default function Page() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-white px-5 py-12">
      <AuthForm mode="register" />
    </main>
  );
}
