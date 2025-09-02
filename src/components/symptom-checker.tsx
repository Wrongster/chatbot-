'use client';

import { useState } from 'react';
import { symptomCheckerData } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { CircleAlert } from 'lucide-react';

const allSymptoms = Object.keys(symptomCheckerData);

export function SymptomChecker() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const handleCheckboxChange = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  return (
    <div className="grid gap-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">What are you experiencing?</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {allSymptoms.map((symptom) => (
            <div
              key={symptom}
              className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted"
            >
              <Checkbox
                id={symptom}
                checked={selectedSymptoms.includes(symptom)}
                onCheckedChange={() => handleCheckboxChange(symptom)}
              />
              <label
                htmlFor={symptom}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {symptom}
              </label>
            </div>
          ))}
        </div>
      </div>
      
      <Alert>
        <CircleAlert className="h-4 w-4" />
        <AlertTitle>Disclaimer</AlertTitle>
        <AlertDescription>
          This tool provides general information and is not a substitute for professional medical advice. Consult a healthcare provider for any health concerns.
        </AlertDescription>
      </Alert>


      <div className="grid gap-6">
        {selectedSymptoms.length > 0 ? (
          selectedSymptoms.map((symptom) => (
            <Card key={symptom} className="animate-in fade-in-50">
              <CardHeader>
                <CardTitle>{symptom}</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Possible Causes</h4>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    {symptomCheckerData[symptom].possibleCauses.map((cause, i) => (
                      <li key={i}>{cause}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Recommendations & Tips</h4>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    {symptomCheckerData[symptom].recommendations.map((rec, i) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>Select a symptom above to see related information.</p>
          </div>
        )}
      </div>
    </div>
  );
}
