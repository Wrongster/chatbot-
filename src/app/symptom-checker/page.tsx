import { PageHeader } from '@/components/page-header';
import { SymptomChecker } from '@/components/symptom-checker';
import { Card, CardContent } from '@/components/ui/card';

export default function SymptomCheckerPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Symptom Checker"
        description="Select your symptoms to see potential causes and lifestyle tips."
      />
      <main className="flex-1 p-4 md:p-6">
        <Card>
          <CardContent className="p-6">
            <SymptomChecker />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
