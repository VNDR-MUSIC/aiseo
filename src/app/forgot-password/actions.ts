'use server';

import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import { initializeFirebase } from '@/firebase';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Please enter a valid email address.'),
});

type FormState = {
  message: string | null;
  error: string | null;
  errors: {
    email?: string[];
  } | null;
};

export async function sendPasswordResetLink(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    email: formData.get('email'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: null,
      error: 'Invalid email provided.',
    };
  }

  try {
    const { auth } = initializeFirebase();
    await sendPasswordResetEmail(auth, validatedFields.data.email);
    return {
      message: 'Password reset link sent! Please check your email.',
      error: null,
      errors: null,
    };
  } catch (e: any) {
    let errorMessage = 'An unexpected error occurred.';
    if (e.code === 'auth/user-not-found') {
      errorMessage = 'No user found with this email address.';
    }
    console.error('Password reset error:', e);
    return {
      message: null,
      error: errorMessage,
      errors: null,
    };
  }
}
