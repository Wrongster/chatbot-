import { PageHeader } from '@/components/page-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { glossaryTerms } from '@/lib/data';

export default function GlossaryPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHeader
        title="Glossary of Terms"
        description="Understand common gut health terminology with these simple explanations."
      />
      <main className="flex-1 p-4 md:p-6">
        <Card>
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {glossaryTerms.map((item, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    {item.term}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {item.definition}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
