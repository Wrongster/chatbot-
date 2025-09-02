'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getRecommendations } from '@/app/recommendations/actions';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  symptoms: z.string().min(10, 'Please describe your symptoms in more detail.'),
  medicalHistory: z.string().optional(),
});

export function RecommendationsForm() {
  const [isPending, startTransition] = useTransition();
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: '',
      medicalHistory: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setRecommendation(null);
    startTransition(async () => {
      const result = await getRecommendations({
        symptoms: values.symptoms,
        medicalHistory: values.medicalHistory || 'No relevant medical history provided.',
      });
      setRecommendation(result.recommendations);
    });
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Your Information</CardTitle>
          <CardDescription>
            The more detail you provide, the better the recommendations. This is not a substitute for professional medical advice.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="symptoms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Symptoms</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I've been bloated for three days, especially after eating salads..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe what you're feeling, when it happens, and for how long.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="medicalHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relevant Medical History (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Diagnosed with IBS, lactose intolerance, taking antibiotics..."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Include any diagnosed conditions, allergies, or medications.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Get My Recommendations'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center">
        {isPending && (
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p>Our AI is crafting your personalized plan...</p>
            </div>
        )}
        {!isPending && recommendation && (
            <Card className="w-full animate-in fade-in-50">
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'>
                        <Sparkles className="h-6 w-6 text-primary" />
                        Your Personalized Recommendations
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="prose prose-sm max-w-none text-foreground dark:prose-invert whitespace-pre-wrap font-body">
                        {recommendation}
                    </div>
                </CardContent>
            </Card>
        )}
         {!isPending && !recommendation && (
            <div className="text-center text-muted-foreground">
                <Sparkles className="mx-auto h-12 w-12" />
                <p className="mt-4">Your recommendations will appear here.</p>
            </div>
         )}
      </div>
    </div>
  );
}
