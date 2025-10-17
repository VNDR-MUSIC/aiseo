'use server'

import { generateBlogPost, type GenerateBlogPostOutput, type GenerateBlogPostInput } from '@/ai/flows/generate-blog-posts'
import { z } from 'zod'
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { initializeFirebase, errorEmitter, FirestorePermissionError } from '@/firebase'
import { getAuth } from 'firebase/auth'

const schema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters long'),
  keywords: z.string().min(3, 'Keywords must be at least 3 characters long'),
  targetAudience: z.string().min(3, 'Target audience must be at least 3 characters long'),
  tone: z.string(),
  length: z.string(),
})

type FormState = {
    data: GenerateBlogPostOutput | null;
    error: string | null;
    errors: {
        topic?: string[];
        keywords?: string[];
        targetAudience?: string[];
        tone?: string[];
        length?: string[];
    } | null;
}

export async function createBlogPost(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    topic: formData.get('topic'),
    keywords: formData.get('keywords'),
    targetAudience: formData.get('targetAudience'),
    tone: formData.get('tone'),
    length: formData.get('length'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
      error: 'Invalid input provided.'
    }
  }

  try {
    const { auth } = initializeFirebase();
    const currentUser = auth.currentUser;

    if (!currentUser) {
        return { data: null, error: 'You must be logged in to create content.', errors: null }
    }

    const result = await generateBlogPost(validatedFields.data as GenerateBlogPostInput)
    
    // Save to Firestore
    const { firestore } = initializeFirebase();
    const contentCollection = collection(firestore, 'content');
    const newPost = {
        title: result.title,
        body: result.content,
        userId: currentUser.uid,
        createdAt: serverTimestamp(),
    };

    addDoc(contentCollection, newPost)
      .catch((error) => {
        const permissionError = new FirestorePermissionError({
          path: contentCollection.path,
          operation: 'create',
          requestResourceData: newPost,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
    
    return { data: result, error: null, errors: null }
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    // Do not log the error with console.error as it is now handled globally
    return { data: null, error: `An unexpected error occurred while generating the blog post: ${errorMessage}`, errors: null }
  }
}
