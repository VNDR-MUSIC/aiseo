'use server';

/**
 * @fileOverview AI agent for generating legal documents.
 *
 * - generateLegalDocument - A function that generates legal documents.
 * - GenerateLegalDocumentInput - The input type for the generateLegalDocument function.
 * - GenerateLegalDocumentOutput - The return type for the generateLegalDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLegalDocumentInputSchema = z.object({
  documentType: z.string().describe('The type of legal document to generate (e.g., Terms of Service, Privacy Policy).'),
  companyName: z.string().describe('The name of the company.'),
  companyLocation: z.string().describe('The location of the company (e.g., city, state, country).'),
  websiteUrl: z.string().describe('The URL of the company\'s website.'),
});
export type GenerateLegalDocumentInput = z.infer<typeof GenerateLegalDocumentInputSchema>;

const GenerateLegalDocumentOutputSchema = z.object({
  title: z.string().describe('The title of the generated legal document.'),
  content: z.string().describe('The content of the generated legal document in Markdown format.'),
});
export type GenerateLegalDocumentOutput = z.infer<typeof GenerateLegalDocumentOutputSchema>;

export async function generateLegalDocument(input: GenerateLegalDocumentInput): Promise<GenerateLegalDocumentOutput> {
  return generateLegalDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLegalDocumentPrompt',
  input: {schema: GenerateLegalDocumentInputSchema},
  output: {schema: GenerateLegalDocumentOutputSchema},
  prompt: `You are an expert legal assistant specializing in generating standard legal documents for online businesses.

  You will generate a "{{documentType}}" for a company with the following details:
  - Company Name: {{{companyName}}}
  - Company Location: {{{companyLocation}}}
  - Website URL: {{{websiteUrl}}}

  The document should be comprehensive, well-structured, and use clear language. The output should be in Markdown format.

  Generate the document now.`,
});

const generateLegalDocumentFlow = ai.defineFlow(
  {
    name: 'generateLegalDocumentFlow',
    inputSchema: GenerateLegalDocumentInputSchema,
    outputSchema: GenerateLegalDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
