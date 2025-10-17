'use server';

import { generateReport, GenerateReportInputSchema, type GenerateReportOutput } from '@/ai/flows/generate-report-flow';
import { z } from 'zod';

type FormState = {
  data: GenerateReportOutput | null;
  error: string | null;
  errors: {
    reportName?: string[];
    recipientName?: string[];
  } | null;
};

export async function generateReportAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = GenerateReportInputSchema.safeParse({
    reportName: formData.get('reportName'),
    recipientName: formData.get('recipientName'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
      error: 'Invalid input provided.',
    };
  }

  try {
    const result = await generateReport(validatedFields.data);
    return { data: result, error: null, errors: null };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { data: null, error: `An unexpected error occurred while generating the report: ${errorMessage}`, errors: null };
  }
}
