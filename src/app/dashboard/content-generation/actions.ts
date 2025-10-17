'use server'

import { generateBlogPost, type GenerateBlogPostOutput, type GenerateBlogPostInput } from '@/ai/flows/generate-blog-posts'
import { z } from 'zod'
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { initializeFirebase, errorEmitter, FirestorePermissionError } from '@/firebase'
import { getAuth } from 'firebase/auth'
import { markdown } from 'markdown';


const schema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters long'),
  keywords: z.string().min(3, 'Keywords must be at least 3 characters long'),
  length: z.string(),

  // Brand profile fields (optional)
  companyName: z.string().optional(),
  missionStatement: z.string().optional(),
  brandVoice: z.string().optional(),
  targetAudience: z.string().optional(),
  keyProducts: z.string().optional(),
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
    length: formData.get('length'),
    // Pass brand profile data from the form
    companyName: formData.get('companyName'),
    missionStatement: formData.get('missionStatement'),
    brandVoice: formData.get('brandVoice'),
    targetAudience: formData.get('targetAudience'),
    keyProducts: formData.get('keyProducts'),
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
    
    // The validated data now includes the brand profile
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
