
'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogoWithText } from "@/components/logo";
import { useAuth, useUser, setDocumentNonBlocking } from "@/firebase";
import { doc, getFirestore } from 'firebase/firestore'
import { initiateGoogleSignIn } from "@/firebase/non-blocking-login";
import {
  Auth,
  createUserWithEmailAndPassword,
  updateProfile,
  FirebaseError,
} from 'firebase/auth';
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";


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

const GoogleIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="size-4 mr-2">
      <title>Google</title>
      <path
        fill="currentColor"
        d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 1.62-4.88 1.62-4.42 0-8.03-3.6-8.03-8.03s3.6-8.03 8.03-8.03c2.5 0 4.1.98 5.05 1.92l2.6-2.6C18.16 1.15 15.6.38 12.48.38c-6.77 0-12.25 5.48-12.25 12.25s5.48 12.25 12.25 12.25c6.9 0 11.95-4.88 11.95-12.08 0-.8-.08-1.56-.2-2.32H12.48z"
      />
    </svg>
  );

const LinkedInIcon = () => (
<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="size-4 mr-2">
    <title>LinkedIn</title>
    <path
    fill="currentColor"
    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"
    />
</svg>
);


export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(false);
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = getFirestore();

  const initiateEmailSignUp = useCallback(async (authInstance: Auth, email: string, password: string, displayName: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
      await updateProfile(userCredential.user, { displayName });

      const userDocRef = doc(firestore, 'users', userCredential.user.uid);
      setDocumentNonBlocking(userDocRef, {
        id: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: displayName,
        photoURL: userCredential.user.photoURL,
        role: 'content reviewer'
      }, { merge: true });

    } catch (error) {
      if (error instanceof FirebaseError) {
        toast({
          variant: 'destructive',
          title: 'Registration Failed',
          description: getAuthErrorMessage(error),
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Registration Failed',
          description: 'An unexpected error occurred.',
        });
      }
      setLoading(false);
    }
  }, [firestore, toast]);


  useEffect(() => {
    if (!isUserLoading && user) {
      toast({ title: "Registration Successful", description: "Welcome! Redirecting you to the dashboard." });
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router, toast]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      toast({ variant: "destructive", title: "Registration Failed", description: "Please fill out all fields." });
      return;
    }
    setLoading(true);
    await initiateEmailSignUp(auth, email, password, fullName);
  };

  const handleGoogleLogin = () => {
    setSocialLoading(true);
    initiateGoogleSignIn(auth, () => {
      setSocialLoading(false);
    });
  };

  if (isUserLoading || user) {
    return (
        <div className="flex min-h-screen w-full items-center justify-center">
            <Loader2 className="h-16 w-16 animate-spin text-accent" />
        </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <Card className="mx-auto max-w-sm w-full shadow-accent/20 shadow-lg">
        <CardHeader className="space-y-4 text-center">
          <div className="inline-block mx-auto">
            <LogoWithText />
          </div>
          <CardTitle className="text-2xl font-headline">Create an Account</CardTitle>
          <CardDescription>
            Enter your information to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="full-name">Full Name</Label>
                <Input 
                  id="full-name" 
                  placeholder="Ada Lovelace" 
                  required 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={loading || socialLoading}
                />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading || socialLoading}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading || socialLoading}
              />
            </div>
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={loading || socialLoading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create an account
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <Button variant="outline" onClick={handleGoogleLogin} disabled={loading || socialLoading}>
                {socialLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <GoogleIcon />}
                Google
              </Button>
              <Button variant="outline" disabled={true}><LinkedInIcon/>LinkedIn</Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

    