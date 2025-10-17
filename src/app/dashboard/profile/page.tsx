
'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { updateUserProfile } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, Save } from 'lucide-react'
import { useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'
import { useUser } from '@/firebase'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" disabled={pending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
      Save Changes
    </Button>
  )
}

export default function ProfilePage() {
  const initialState = { data: null, error: null, errors: null }
  const [state, formAction] = useFormState(updateUserProfile, initialState)
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: state.error,
      })
    }
    if (state.data?.success) {
        toast({
          title: "Profile Updated!",
          description: "Your changes have been saved.",
        })
    }
  }, [state, toast])
  
  if (isUserLoading) {
    return (
        <div className="flex min-h-[80vh] w-full items-center justify-center">
            <Loader2 className="h-16 w-16 animate-spin text-accent" />
        </div>
    );
  }

  return (
    <div className="grid gap-8 max-w-2xl mx-auto">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Your Profile</h1>
        <p className="text-muted-foreground">
          Manage your personal account settings.
        </p>
      </div>
        <form action={formAction}>
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Personal Information</CardTitle>
            <CardDescription>
                Update your display name. Your email is used for login and cannot be changed here.
            </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                    <Label htmlFor="displayName">Full Name</Label>
                    <Input id="displayName" name="displayName" placeholder="e.g., Ada Lovelace" defaultValue={user?.displayName || ''} />
                    {state.errors?.displayName && <p className="text-sm text-destructive">{state.errors.displayName[0]}</p>}
                    </div>

                     <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" defaultValue={user?.email || ''} disabled />
                    </div>
                </div>
                
                <SubmitButton />
            </CardContent>
        </Card>
        </form>
    </div>
  )
}
