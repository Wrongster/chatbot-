'use client';

import { useState, useMemo, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, PlusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { symptomCheckerData } from '@/lib/data';

const symptomOptions = Object.keys(symptomCheckerData);

const logSchema = z.object({
  date: z.date(),
  symptom: z.string().min(1, 'Please select a symptom'),
  severity: z.number().min(0).max(10),
});

type LogEntry = z.infer<typeof logSchema>;
type FormValues = Omit<LogEntry, 'severity'> & { severity: [number] };

const initialLogs: LogEntry[] = [
    { date: new Date(new Date().setDate(new Date().getDate() - 4)), symptom: "Bloating", severity: 7 },
    { date: new Date(new Date().setDate(new Date().getDate() - 3)), symptom: "Bloating", severity: 5 },
    { date: new Date(new Date().setDate(new Date().getDate() - 2)), symptom: "Bloating", severity: 6 },
    { date: new Date(new Date().setDate(new Date().getDate() - 1)), symptom: "Bloating", severity: 4 },
];

export function ProgressTracker() {
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(
      logSchema.extend({ severity: z.array(z.number()).length(1) })
    ),
    defaultValues: {
      date: new Date(),
      symptom: 'Bloating',
      severity: [5],
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const newLog: LogEntry = { ...data, severity: data.severity[0] };
    setLogs((prev) => [...prev, newLog].sort((a,b) => a.date.getTime() - b.date.getTime()));
    form.reset();
  };

  const chartData = useMemo(() => {
    const groupedBySymptom: { [key: string]: { date: string; [symptom: string]: number | string }[] } = {};
  
    logs.forEach(log => {
      if (!groupedBySymptom[log.symptom]) {
        groupedBySymptom[log.symptom] = [];
      }
    });
  
    const allDates = [...new Set(logs.map(log => format(log.date, 'MMM d')))];
    
    const data = allDates.map(dateStr => {
      const entry: {[key: string]: any} = { date: dateStr };
      const logsForDate = logs.filter(log => format(log.date, 'MMM d') === dateStr);
      
      Object.keys(groupedBySymptom).forEach(symptom => {
        const logForSymptom = logsForDate.find(l => l.symptom === symptom);
        entry[symptom] = logForSymptom ? logForSymptom.severity : null;
      });
      return entry;
    });

    return data;
  
  }, [logs]);

  const trackedSymptoms = useMemo(() => Object.keys(chartData[0] || {}).filter(key => key !== 'date'), [chartData]);

  if (!isMounted) {
    return null;
  }
  
  const chartConfig = {
    severity: { label: "Severity" },
    ...trackedSymptoms.reduce((acc, symptom) => {
        acc[symptom] = { label: symptom };
        return acc;
    }, {} as any)
  };


  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Log a Symptom</CardTitle>
          <CardDescription>Add a new entry to track your symptoms.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="grid md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date > new Date() || date < new Date('1900-01-01')}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="symptom"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Symptom</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a symptom" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {symptomOptions.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="severity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Severity: {field.value}</FormLabel>
                    <FormControl>
                      <Slider
                        min={0}
                        max={10}
                        step={1}
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Log
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Symptom Trends</CardTitle>
          <CardDescription>
            Visualize your symptom severity over time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip
                    content={<ChartTooltipContent />}
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  {trackedSymptoms.map((symptom, i) => (
                    <Line key={symptom} type="monotone" dataKey={symptom} stroke={`hsl(var(--chart-${(i % 5) + 1}))`} strokeWidth={2} dot={false} connectNulls />
                  ))}
                </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
