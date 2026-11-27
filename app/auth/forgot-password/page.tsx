import { AuthForm } from '@/components/auth-form';
export const metadata = { title: 'Forgot' };
export default function Page() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#091629] px-5 py-12">
      <AuthForm mode="forgot" />
    </main>
  );
}
