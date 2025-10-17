'use server';

/**
 * @fileOverview An AI agent that generates a comprehensive report based on dashboard data.
 *
 * - generateReport - The main function to trigger the report generation.
 * - GenerateReportInput - The input schema for the flow.
 * - GenerateReportOutput - The output schema for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Mock data, in a real scenario this would be fetched from a database or API
const seoData = [
  { month: "Jan", organic: 186, paid: 80 },
  { month: "Feb", organic: 305, paid: 200 },
  { month: "Mar", organic: 237, paid: 120 },
  { month: "Apr", organic: 73, paid: 190 },
  { month: "May", organic: 209, paid: 130 },
  { month: "Jun", organic: 214, paid: 140 },
];
const audienceData = [
  { date: "24-01-01", new: 52, returning: 120 },
  { date: "24-01-08", new: 65, returning: 145 },
  { date: "24-01-15", new: 78, returning: 150 },
  { date: "24-01-22", new: 90, returning: 180 },
  { date: "24-01-29", new: 110, returning: 175 },
  { date: "24-02-05", new: 95, returning: 210 },
];
const geoData = [
    { country: "USA", users: 2134 },
    { country: "UK", users: 1892 },
    { country: "Germany", users: 1523 },
    { country: "Canada", users: 1245 },
    { country: "France", users: 978 },
    { country: "Japan", users: 850 },
    { country: "India", users: 765 },
];


// Define a tool to fetch the dashboard data.
const getDashboardData = ai.defineTool(
  {
    name: 'getDashboardData',
    description: 'Fetches the SEO, GEO, and AGO data for the report.',
    inputSchema: z.object({}), // No input needed for this simple tool
    outputSchema: z.object({
        seoData: z.any(),
        geoData: z.any(),
        audienceData: z.any(),
    }),
  },
  async () => {
    // In a real application, you would fetch this data from your database.
    return {
      seoData,
      geoData,
      audienceData,
    };
  }
);


// Define the input schema for the main flow
export const GenerateReportInputSchema = z.object({
  reportName: z.string().describe('The name for the generated report, e.g., "Q2 Performance Report".'),
  recipientName: z.string().describe('The name of the person or team receiving the report.'),
});
export type GenerateReportInput = z.infer<typeof GenerateReportInputSchema>;


// Define the output schema for the main flow
export const GenerateReportOutputSchema = z.object({
  reportTitle: z.string().describe('The generated title for the report.'),
  reportContent: z.string().describe('The full report content in Markdown format.'),
});
export type GenerateReportOutput = z.infer<typeof GenerateReportOutputSchema>;


// Define the prompt for generating the report
const reportPrompt = ai.definePrompt({
    name: 'generateReportPrompt',
    input: { schema: z.object({
        reportName: z.string(),
        recipientName: z.string(),
        seoData: z.any(),
        geoData: z.any(),
        audienceData: z.any(),
    })},
    output: { schema: GenerateReportOutputSchema },
    prompt: `You are an expert data analyst and business strategist. Your task is to generate a comprehensive, easy-to-understand performance report for {{{recipientName}}}.

    Report Name: {{{reportName}}}
    
    You have been provided with the following data:
    - SEO Performance Data (Organic vs. Paid Traffic): {{{JSON.stringify seoData}}}
    - Geolocation Data (Top countries by user count): {{{JSON.stringify geoData}}}
    - Audience Growth Data (New vs. Returning Users): {{{JSON.stringify audienceData}}}

    Instructions:
    1.  **Generate a clear and concise title** for the report.
    2.  **Write an Executive Summary:** Start with a brief overview of the key findings and trends.
    3.  **Analyze each data set (SEO, GEO, Audience):**
        -   Describe the main trends and what they mean.
        -   Identify any significant highlights, opportunities, or areas for concern.
        -   Use bullet points for clarity.
    4.  **Provide Strategic Recommendations:** Based on your analysis, suggest 3-5 actionable steps the recipient could take to improve performance.
    5.  **Concluding Summary:** End with a brief concluding paragraph.
    6.  **Formatting:** The entire output must be in well-structured Markdown format. Use headings, subheadings, bold text, and lists to make the report scannable and professional.
    `
});


// Main flow definition
const generateReportFlow = ai.defineFlow(
  {
    name: 'generateReportFlow',
    inputSchema: GenerateReportInputSchema,
    outputSchema: GenerateReportOutputSchema,
    tools: [getDashboardData],
  },
  async (input) => {
    // Step 1: Fetch the dashboard data using the tool
    const data = await getDashboardData({});
    
    // Step 2: Generate the report using the prompt and the fetched data
    const { output } = await reportPrompt({
        ...input,
        ...data,
    });

    if (!output) {
        throw new Error("Failed to generate the report.");
    }
    
    return output;
  }
);


// Exported wrapper function to be called from the application
export async function generateReport(input: GenerateReportInput): Promise<GenerateReportOutput> {
  return generateReportFlow(input);
}
