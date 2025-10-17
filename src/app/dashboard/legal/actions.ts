'use server'

import { generateLegalDocument, type GenerateLegalDocumentOutput, type GenerateLegalDocumentInput } from '@/ai/flows/generate-legal-document'
import { z } from 'zod'

const schema = z.object({
  documentType: z.string(),
  companyName: z.string().min(2, 'Company name must be at least 2 characters long'),
  companyLocation: z.string().min(3, 'Company location must be at least 3 characters long'),
  websiteUrl: z.string().url('Please enter a valid URL'),
})

type FormState = {
    data: GenerateLegalDocumentOutput | null;
    error: string | null;
    errors: {
        companyName?: string[];
        companyLocation?: string[];
        websiteUrl?: string[];
    } | null;
}

export async function generateDocument(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    documentType: formData.get('documentType'),
    companyName: formData.get('companyName'),
    companyLocation: formData.get('companyLocation'),
    websiteUrl: formData.get('websiteUrl'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
      error: 'Invalid input provided.'
    }
  }

  try {
    const result = await generateLegalDocument(validatedFields.data as GenerateLegalDocumentInput)
    return { data: result, error: null, errors: null }
  } catch (e) {
    console.error(e)
    return { data: null, error: 'An unexpected error occurred while generating the document.', errors: null }
  }
}
