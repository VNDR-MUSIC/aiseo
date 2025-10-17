
'use server'

import { rewriteArticleFromUrl, RewriteArticleInputSchema, type RewriteArticleOutput } from '@/ai/flows/rewrite-article-flow'
import { z } from 'zod'

type FormState = {
    data: RewriteArticleOutput | null;
    error: string | null;
    errors: {
        url?: string[];
        tone?: string[];
        targetAudience?: string[];
    } | null;
}

export async function rewriteArticleAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = RewriteArticleInputSchema.safeParse({
    url: formData.get('url'),
    tone: formData.get('tone'),
    targetAudience: formData.get('targetAudience'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
      error: 'Invalid input provided.'
    }
  }

  try {
    const result = await rewriteArticleFromUrl(validatedFields.data)
    return { data: result, error: null, errors: null }
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { data: null, error: `An unexpected error occurred while rewriting the article: ${errorMessage}`, errors: null }
  }
}
