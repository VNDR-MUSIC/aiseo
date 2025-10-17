
'use server'

import { z } from 'zod'
import { initializeFirebase, errorEmitter, FirestorePermissionError } from '@/firebase'
import { updateProfile } from 'firebase/auth'
import { doc, updateDoc } from 'firebase/firestore'
import { revalidatePath } from 'next/cache'

const schema = z.object({
  displayName: z.string().min(2, 'Full name must be at least 2 characters.'),
})

type FormState = {
    data: { success: boolean } | null;
    error: string | null;
    errors: {
        displayName?: string[];
    } | null;
}

export async function updateUserProfile(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    displayName: formData.get('displayName'),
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
        return { data: null, error: 'You must be logged in to update your profile.', errors: null }
    }
    
    const { displayName } = validatedFields.data;

    // 1. Update Firebase Auth profile
    await updateProfile(currentUser, { displayName });

    // 2. Update Firestore document
    const userDocRef = doc(firestore, 'users', currentUser.uid);
    const dataToUpdate = { displayName };
    
    updateDoc(userDocRef, dataToUpdate)
        .catch((error) => {
            const permissionError = new FirestorePermissionError({
            path: userDocRef.path,
            operation: 'update',
            requestResourceData: dataToUpdate,
            });
            errorEmitter.emit('permission-error', permissionError);
        });

    // Revalidate the dashboard layout to show the new name immediately
    revalidatePath('/dashboard', 'layout');
    
    return { data: { success: true }, error: null, errors: null }
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { data: null, error: `An unexpected error occurred: ${errorMessage}`, errors: null }
  }
}
