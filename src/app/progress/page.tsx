import { PageHeader } from '@/components/page-header';
import { ProgressTracker } from '@/components/progress-tracker';

export default function ProgressPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Progress Tracker"
        description="Log your symptoms daily to visualize your gut health journey."
      />
      <main className="flex-1 p-4 md:p-6">
        <ProgressTracker />
      </main>
    </div>
  );
}
