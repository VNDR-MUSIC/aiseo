
'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  FirebaseError,
  GoogleAuthProvider,
  signInWithPopup,
  getAdditionalUserInfo
} from 'firebase/auth';
import { toast } from '@/hooks/use-toast';
import { doc, getFirestore } from 'firebase/firestore';
import { setDocumentNonBlocking } from './non-blocking-updates';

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
    case 'auth/popup-closed-by-user':
      return 'The sign-in window was closed. Please try again.';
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


/** Initiate Google sign-in (non-blocking). */
export function initiateGoogleSignIn(authInstance: Auth, onSettled?: () => void): void {
    const provider = new GoogleAuthProvider();
    signInWithPopup(authInstance, provider)
        .then(async (result) => {
            const additionalInfo = getAdditionalUserInfo(result);
            // If the user is new, create a document for them in Firestore
            if (additionalInfo?.isNewUser) {
                const user = result.user;
                const firestore = getFirestore(authInstance.app);
                const userDocRef = doc(firestore, 'users', user.uid);
                
                // Use a non-blocking write to create the user profile
                setDocumentNonBlocking(userDocRef, {
                    id: user.uid,
                    email: user.email,
                    displayName: user.displayName,
                    photoURL: user.photoURL,
                    role: 'content reviewer' // Default role for new users
                }, { merge: true });
            }
        })
        .catch((error: FirebaseError) => {
            toast({
                variant: 'destructive',
                title: 'Google Sign-In Failed',
                description: getAuthErrorMessage(error),
            });
        })
        .finally(() => {
            onSettled?.();
        });
}

    