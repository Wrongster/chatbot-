import { PageHeader } from '@/components/page-header';
import { RecommendationsForm } from '@/components/recommendations-form';

export default function RecommendationsPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Personalized Recommendations"
        description="Get tailored gut health advice from our AI based on your symptoms and history."
      />
      <main className="flex-1 p-4 md:p-6">
        <RecommendationsForm />
      </main>
    </div>
  );
}
