import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  ArrowRight,
  BotMessageSquare,
  Lightbulb,
  LineChart,
  Stethoscope,
} from 'lucide-react';
import { gutHealthTips } from '@/lib/data';
import { PageHeader } from '@/components/page-header';

export default function DashboardPage() {
  const dailyTip = gutHealthTips[Math.floor(Math.random() * gutHealthTips.length)];

  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Dashboard"
        description="Welcome to Gut Harmony. Here's your daily overview."
      />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-primary" />
                Daily Gut Health Tip
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{dailyTip}</p>
            </CardContent>
          </Card>
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BotMessageSquare className="w-6 h-6 text-primary" />
                AI Health Q&amp;A
              </CardTitle>
              <CardDescription>
                Ask our AI assistant any questions about your gut health.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Link href="/qa" className="w-full">
                <Button className="w-full">
                  Ask a Question <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="w-6 h-6 text-primary" />
                Symptom Checker
              </CardTitle>
              <CardDescription>
                Check your symptoms to understand potential causes.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Link href="/symptom-checker" className="w-full">
                <Button variant="secondary" className="w-full">
                  Check Symptoms
                </Button>
              </Link>
            </CardContent>
          </Card>
          <Card className="md:col-span-2 lg:col-span-1 flex flex-col">
             <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="w-6 h-6 text-primary" />
                Track Your Progress
              </CardTitle>
              <CardDescription>
                Log your symptoms and see your gut health improve over time.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Link href="/progress" className="w-full">
                <Button variant="secondary" className="w-full">
                  Track Progress
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Get Personalized Recommendations</CardTitle>
                <CardDescription>Provide your symptoms and medical history to receive tailored advice from our AI.</CardDescription>
            </CardHeader>
            <CardContent>
                <Link href="/recommendations">
                    <Button>
                        Get Recommendations <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
