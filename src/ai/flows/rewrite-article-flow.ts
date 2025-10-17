'use server';

/**
 * @fileOverview An AI agent that fetches content from a URL, rewrites it, and generates a new image.
 *
 * - rewriteArticleFromUrl - The main function to trigger the article rewriting process.
 * - RewriteArticleInput - The input schema for the flow.
 * - RewriteArticleOutput - The output schema for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { JSDOM } from 'jsdom';

// Define the schema for the tool that fetches article content
const fetchArticleContentSchema = z.object({
  url: z.string().url().describe('The URL of the article to fetch.'),
});

// Define the tool that fetches and extracts article content from a URL
const getArticleContent = ai.defineTool(
  {
    name: 'getArticleContent',
    description: 'Fetches the main content of an article from a given URL.',
    inputSchema: fetchArticleContentSchema,
    outputSchema: z.object({
      title: z.string(),
      content: z.string(),
    }),
  },
  async ({ url }) => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch URL: ${response.statusText}`);
      }
      const html = await response.text();
      const dom = new JSDOM(html);
      const document = dom.window.document;

      // Simple content extraction logic (can be improved)
      const title = document.querySelector('h1')?.textContent || document.title || 'No title found';
      const mainContent = document.querySelector('article') || document.querySelector('main') || document.body;
      
      // Remove script and style tags
      mainContent.querySelectorAll('script, style, nav, header, footer').forEach(el => el.remove());

      return {
        title,
        content: mainContent.textContent?.replace(/\s\s+/g, ' ').trim() || 'No content found',
      };
    } catch (error) {
      console.error('Error fetching article content:', error);
      return { title: '', content: 'Could not fetch content.' };
    }
  }
);


// Define the input schema for the main flow
export const RewriteArticleInputSchema = z.object({
  url: z.string().url().describe('The URL of the article to rewrite.'),
  tone: z.string().optional().describe('The desired tone for the rewritten article (e.g., "Professional", "Casual", "Witty").'),
  targetAudience: z.string().optional().describe('The target audience for the rewritten article (e.g., "Developers", "Marketers").'),
});
export type RewriteArticleInput = z.infer<typeof RewriteArticleInputSchema>;


// Define the output schema for the main flow
export const RewriteArticleOutputSchema = z.object({
  newTitle: z.string().describe('The new, rewritten title of the article.'),
  rewrittenContent: z.string().describe('The rewritten article content in Markdown format.'),
  imageUrl: z.string().url().describe("A data URI of a newly generated image relevant to the article's content. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type RewriteArticleOutput = z.infer<typeof RewriteArticleOutputSchema>;


// Define the prompt for rewriting the article
const rewritePrompt = ai.definePrompt({
    name: 'rewriteArticlePrompt',
    input: { schema: z.object({
        originalTitle: z.string(),
        originalContent: z.string(),
        tone: z.string().optional(),
        targetAudience: z.string().optional(),
    })},
    output: { schema: z.object({
        newTitle: z.string(),
        rewrittenContent: z.string(),
    })},
    prompt: `You are an expert content strategist. Rewrite the following article to make it more engaging and original.
    
    Original Title: {{{originalTitle}}}
    Original Content: {{{originalContent}}}

    Instructions:
    - Change the title to be more compelling.
    - Rewrite the content in a {{#if tone}}"{{tone}}"{{else}}"neutral"{{/if}} tone.
    - Adapt the language for an audience of {{#if targetAudience}}"{{targetAudience}}"{{else}}"a general audience"{{/if}}.
    - Ensure the output is in Markdown format.
    - Do not copy the original content verbatim. The goal is a fresh, unique take on the subject matter.
    `
});


// Main flow definition
const rewriteArticleFlow = ai.defineFlow(
  {
    name: 'rewriteArticleFlow',
    inputSchema: RewriteArticleInputSchema,
    outputSchema: RewriteArticleOutputSchema,
    tools: [getArticleContent],
  },
  async (input) => {
    // Step 1: Fetch the original article content using the tool
    const article = await getArticleContent(input);
    if (!article.content || article.content === 'No content found') {
      throw new Error("Could not retrieve content from the provided URL.");
    }
    
    // Step 2: Generate the rewritten text using the rewrite prompt
    const { output: rewritten } = await rewritePrompt({
        originalTitle: article.title,
        originalContent: article.content,
        tone: input.tone,
        targetAudience: input.targetAudience,
    });

    if (!rewritten) {
        throw new Error("Failed to rewrite the article content.");
    }

    // Step 3: Generate a new image based on the rewritten title
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a visually appealing and professional header image for a blog post titled: "${rewritten.newTitle}". The image should be abstract and related to technology, data, or AI.`,
    });

    if (!media.url) {
        throw new Error("Failed to generate an image for the article.");
    }
    
    // Step 4: Return the final combined output
    return {
      newTitle: rewritten.newTitle,
      rewrittenContent: rewritten.rewrittenContent,
      imageUrl: media.url,
    };
  }
);


// Exported wrapper function to be called from the application
export async function rewriteArticleFromUrl(input: RewriteArticleInput): Promise<RewriteArticleOutput> {
  return rewriteArticleFlow(input);
}
