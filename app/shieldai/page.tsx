import type { Metadata } from 'next';
import { ShieldAIWorkspace } from '@/components/shieldai-workspace';
export const metadata: Metadata = {
  title: 'ShieldAI · Digital safety analysis',
};
export default function ShieldAIPage() {
  return (
    <div className="min-h-screen bg-white">
      <ShieldAIWorkspace />
    </div>
  );
}
