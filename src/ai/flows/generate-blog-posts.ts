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
  targetAudience: z.string().describe('The target audience for the blog post.'),
  tone: z.string().describe('The desired tone of the blog post (e.g., informative, persuasive, humorous).'),
  length: z.string().describe('The desired length of the blog post (e.g., short, medium, long).'),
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
  prompt: `You are an expert content creator specializing in generating high-quality blog posts and knowledge base articles with SEO optimization.

  You will use the provided topic, keywords, target audience, tone, and length to generate a blog post that is engaging and informative.
  The output should be in Markdown format.
  You will also provide SEO recommendations to improve search engine rankings.

  Topic: {{{topic}}}
  Keywords: {{{keywords}}}
  Target Audience: {{{targetAudience}}}
  Tone: {{{tone}}}
  Length: {{{length}}}

  Generate the blog post now.`,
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
