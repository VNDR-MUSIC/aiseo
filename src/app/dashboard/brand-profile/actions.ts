'use server'

import { z } from 'zod'
import { initializeFirebase, errorEmitter, FirestorePermissionError } from '@/firebase'
import { getAuth } from 'firebase/auth'
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore'

const schema = z.object({
  profileId: z.string(),
  companyName: z.string().min(2, 'Company name must be at least 2 characters.'),
  missionStatement: z.string().optional(),
  brandVoice: z.string().optional(),
  targetAudience: z.string().optional(),
  keyProducts: z.string().optional(),
})

type FormState = {
    data: { success: boolean } | null;
    error: string | null;
    errors: {
        companyName?: string[];
        missionStatement?: string[];
        brandVoice?: string[];
        targetAudience?: string[];
        keyProducts?: string[];
    } | null;
}

export async function saveBrandProfile(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    profileId: formData.get('profileId'),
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
    const { auth, firestore } = initializeFirebase();
    const currentUser = auth.currentUser;

    if (!currentUser) {
        return { data: null, error: 'You must be logged in to save a brand profile.', errors: null }
    }
    
    const { profileId, ...profileData } = validatedFields.data;

    const collectionRef = collection(firestore, 'users', currentUser.uid, 'brandProfile');
    
    // Since we want one profile per user, we can use a consistent ID or let Firestore auto-generate one.
    // If we use 'new', it means it's the first save. We can use a specific ID like 'default'.
    const docRef = profileId === 'new' || !profileId ? doc(collectionRef) : doc(collectionRef, profileId);

    const dataToSave = {
        ...profileData,
        userId: currentUser.uid,
        updatedAt: serverTimestamp()
    };

    // Using setDoc with merge:true is like an "upsert"
    setDoc(docRef, dataToSave, { merge: true })
      .catch((error) => {
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: 'write',
          requestResourceData: dataToSave,
        });
        errorEmitter.emit('permission-error', permissionError);
        // We don't return an error here because the global handler will catch it.
      });
    
    return { data: { success: true }, error: null, errors: null }
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { data: null, error: `An unexpected error occurred: ${errorMessage}`, errors: null }
  }
}

    