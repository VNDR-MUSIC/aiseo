'use server';

/**
 * @fileOverview AI agent for generating blog posts and knowledge base articles with SEO optimization.
 *
 * - generateBlogPost - A function that generates blog posts.
 * - GenerateBlogPostInput - The input type for the generateBlogPost function.
 * - GenerateBlogPostOutput - The return type for the generateBlogPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogPostInputSchema = z.object({
  topic: z.string().describe('The topic of the blog post.'),
  keywords: z.string().describe('Comma-separated keywords for SEO optimization.'),
  length: z.string().describe('The desired length of the blog post (e.g., short, medium, long).'),
  
  // Brand Profile fields
  companyName: z.string().optional().describe("The user's company name."),
  missionStatement: z.string().optional().describe("The company's mission statement."),
  brandVoice: z.string().optional().describe("The desired brand voice and tone (e.g., formal, witty, inspiring)."),
  targetAudience: z.string().optional().describe("A description of the primary target audience."),
  keyProducts: z.string().optional().describe("A summary of the company's key products or services."),
});
export type GenerateBlogPostInput = z.infer<typeof GenerateBlogPostInputSchema>;

const GenerateBlogPostOutputSchema = z.object({
  title: z.string().describe('The title of the generated blog post.'),
  content: z.string().describe('The content of the generated blog post in markdown format.'),
  seoRecommendations: z.string().describe('SEO recommendations for the blog post in markdown format.'),
});
export type GenerateBlogPostOutput = z.infer<typeof GenerateBlogPostOutputSchema>;

export async function generateBlogPost(input: GenerateBlogPostInput): Promise<GenerateBlogPostOutput> {
  return generateBlogPostFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogPostPrompt',
  input: {schema: GenerateBlogPostInputSchema},
  output: {schema: GenerateBlogPostOutputSchema},
  prompt: `You are an expert content creator and brand strategist specializing in generating high-quality blog posts with SEO optimization, perfectly matching a company's brand identity.

  You will generate a blog post based on the following topic and brand profile.
  The output must be in Markdown format.
  You will also provide SEO recommendations to improve search engine rankings.

  ## Content Brief
  - Topic: {{{topic}}}
  - Keywords for SEO: {{{keywords}}}
  - Desired Length: {{{length}}}

  ## Brand DNA
  {{#if companyName}}- Company Name: {{{companyName}}}{{/if}}
  {{#if missionStatement}}- Mission: {{{missionStatement}}}{{/if}}
  {{#if brandVoice}}- Brand Voice & Tone: Write in a style that is **{{brandVoice}}**.{{/if}}
  {{#if targetAudience}}- Target Audience: The content should be written for **{{targetAudience}}**.{{/if}}
  {{#if keyProducts}}- Key Products/Services to mention where relevant: {{{keyProducts}}}{{/if}}

  {{#unless brandVoice}}
  - Brand Voice & Tone: Write in a neutral, informative style.
  {{/unless}}

  Generate the blog post now. Ensure it is engaging, informative, and perfectly aligned with the provided Brand DNA.
  `,
});

const generateBlogPostFlow = ai.defineFlow(
  {
    name: 'generateBlogPostFlow',
    inputSchema: GenerateBlogPostInputSchema,
    outputSchema: GenerateBlogPostOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
