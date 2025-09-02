import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { resourceLibrary } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function ResourcesPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Resource Library"
        description="Explore these curated articles from trusted sources to deepen your knowledge."
      />
      <main className="flex-1 p-4 md:p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resourceLibrary.map((resource, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle>{resource.title}</CardTitle>
                <CardDescription>Source: {resource.source}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{resource.description}</p>
              </CardContent>
              <CardFooter>
                <Link href={resource.url} target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button variant="secondary" className="w-full">
                    Read More
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
