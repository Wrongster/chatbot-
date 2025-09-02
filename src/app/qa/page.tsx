import { PageHeader } from '@/components/page-header';
import { QAChat } from '@/components/qa-chat';

export default function QAPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="AI Gut Health Q&amp;A"
        description="Ask our AI assistant anything about gut health. This is not medical advice."
      />
      <main className="flex-grow flex flex-col p-4 md:p-6">
        <QAChat />
      </main>
    </div>
  );
}
