'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { saveBrandProfile } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, Save } from 'lucide-react'
import { useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'
import { useBrandProfile } from './_hooks/use-brand-profile'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" disabled={pending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
      Save Profile
    </Button>
  )
}

export default function BrandProfilePage() {
  const initialState = { data: null, error: null, errors: null }
  const [state, formAction] = useFormState(saveBrandProfile, initialState)
  const { profile, isLoading, error: loadError } = useBrandProfile();
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: state.error,
      })
    }
    if (state.data) {
        toast({
          title: "Profile Saved!",
          description: "Your brand profile has been updated.",
        })
    }
  }, [state, toast])
  
    useEffect(() => {
    if (loadError) {
      toast({
        variant: "destructive",
        title: "Load Failed",
        description: "Could not load your brand profile. " + loadError.message,
      })
    }
  }, [loadError, toast])


  if (isLoading) {
    return (
        <div className="flex min-h-[80vh] w-full items-center justify-center">
            <Loader2 className="h-16 w-16 animate-spin text-accent" />
        </div>
    );
  }

  return (
    <div className="grid gap-8">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Brand Profile</h1>
        <p className="text-muted-foreground">
          Define your brand's core identity. This information will be used by the AI to generate on-brand content.
        </p>
      </div>
        <form action={formAction}>
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Brand DNA</CardTitle>
            <CardDescription>
                Provide the AI with the essential details about your brand.
            </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <input type="hidden" name="profileId" value={profile?.id || 'new'} />
                <div className="grid gap-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input id="companyName" name="companyName" placeholder="e.g., Acme Corporation" defaultValue={profile?.companyName} />
                  {state.errors?.companyName && <p className="text-sm text-destructive">{state.errors.companyName[0]}</p>}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="missionStatement">Mission Statement</Label>
                  <Textarea id="missionStatement" name="missionStatement" placeholder="e.g., To build the best gadgets in the world." className="min-h-24" defaultValue={profile?.missionStatement} />
                  {state.errors?.missionStatement && <p className="text-sm text-destructive">{state.errors.missionStatement[0]}</p>}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="brandVoice">Brand Voice & Tone</Label>
                  <Textarea id="brandVoice" name="brandVoice" placeholder="e.g., Witty, innovative, and slightly rebellious." className="min-h-24" defaultValue={profile?.brandVoice} />
                   {state.errors?.brandVoice && <p className="text-sm text-destructive">{state.errors.brandVoice[0]}</p>}
                </div>
                
                 <div className="grid gap-2">
                  <Label htmlFor="targetAudience">Target Audience</Label>
                  <Textarea id="targetAudience" name="targetAudience" placeholder="e.g., Tech enthusiasts, early adopters, and cartoon coyotes." className="min-h-24" defaultValue={profile?.targetAudience} />
                   {state.errors?.targetAudience && <p className="text-sm text-destructive">{state.errors.targetAudience[0]}</p>}
                </div>

                 <div className="grid gap-2">
                  <Label htmlFor="keyProducts">Key Products/Services</Label>
                  <Textarea id="keyProducts" name="keyProducts" placeholder="e.g., Invisible paint, rocket-powered roller skates, earthquake pills." className="min-h-32" defaultValue={profile?.keyProducts}/>
                   {state.errors?.keyProducts && <p className="text-sm text-destructive">{state.errors.keyProducts[0]}</p>}
                </div>
                
                <SubmitButton />
            </CardContent>
        </Card>
        </form>
    </div>
  )
}

    