'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  FirebaseError,
} from 'firebase/auth';
import { toast } from '@/hooks/use-toast';

// Helper to get a user-friendly error message from a FirebaseError
function getAuthErrorMessage(error: FirebaseError): string {
  switch (error.code) {
    case 'auth/invalid-email':
      return 'The email address is not valid.';
    case 'auth/user-disabled':
      return 'This user account has been disabled.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'This email address is already in use.';
    case 'auth/weak-password':
      return 'The password is too weak. Please use at least 6 characters.';
    default:
      return 'An unexpected authentication error occurred.';
  }
}

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth, onSettled?: () => void): void {
  signInAnonymously(authInstance)
    .catch((error: FirebaseError) => {
      toast({
        variant: 'destructive',
        title: 'Anonymous Sign-In Failed',
        description: getAuthErrorMessage(error),
      });
    })
    .finally(() => {
        onSettled?.();
    });
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string, onSettled?: () => void): void {
  createUserWithEmailAndPassword(authInstance, email, password)
    .catch((error: FirebaseError) => {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: getAuthErrorMessage(error),
      });
    })
    .finally(() => {
        onSettled?.();
    });
}

/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string, onSettled?: () => void): void {
  signInWithEmailAndPassword(authInstance, email, password)
    .catch((error: FirebaseError) => {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: getAuthErrorMessage(error),
      });
    })
    .finally(() => {
        onSettled?.();
    });
}
