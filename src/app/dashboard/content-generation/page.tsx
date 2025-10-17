'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { createBlogPost } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, Sparkles, Info } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useToast } from '@/hooks/use-toast'
import { SavedContentList } from './_components/saved-content-list'
import { useBrandProfile } from '../brand-profile/_hooks/use-brand-profile'
import Link from 'next/link'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" disabled={pending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Generate On-Brand Content
    </Button>
  )
}

export default function ContentGenerationPage() {
  const initialState = { data: null, error: null, errors: null }
  const [state, formAction] = useFormState(createBlogPost, initialState)
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const { profile, isLoading: isProfileLoading } = useBrandProfile();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: state.error,
      })
    }
    if(state.data){
        toast({
          title: "Content Generated!",
          description: "Your new on-brand blog post has been saved.",
        })
        formRef.current?.reset();
    }
  }, [state, toast])

  return (
    <div className="grid gap-8">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Content Generation</h1>
        <p className="text-muted-foreground">
          Create and save high-quality, SEO-optimized blog posts and articles that are perfectly aligned with your brand identity.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <form ref={formRef} action={formAction} className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Content Brief</CardTitle>
                <CardDescription>
                  Provide the AI with details about the content you want to create. Your saved Brand Profile will be used automatically.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                 {isProfileLoading ? (
                  <div className="flex items-center justify-center rounded-lg border border-dashed p-4">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    <span>Loading Brand Profile...</span>
                  </div>
                ) : !profile ? (
                   <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle className="font-headline">Define Your Brand</AlertTitle>
                    <AlertDescription>
                      <p>Your Brand Profile is empty. For best results, define it first.</p>
                       <Button asChild variant="link" className="p-0 h-auto mt-2">
                          <Link href="/dashboard/brand-profile">
                            Go to Brand Profile
                          </Link>
                       </Button>
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Alert variant="default" className="bg-secondary">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <AlertTitle className="font-headline text-accent">Brand Profile Loaded</AlertTitle>
                    <AlertDescription>
                      The AI will use your saved brand voice, target audience, and more.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Hidden inputs to pass brand profile data to the server action */}
                <input type="hidden" name="companyName" value={profile?.companyName || ''} />
                <input type="hidden" name="missionStatement" value={profile?.missionStatement || ''} />
                <input type="hidden" name="brandVoice" value={profile?.brandVoice || ''} />
                <input type="hidden" name="targetAudience" value={profile?.targetAudience || ''} />
                <input type="hidden" name="keyProducts" value={profile?.keyProducts || ''} />


                <div className="grid gap-2">
                  <Label htmlFor="topic">Topic</Label>
                  <Input id="topic" name="topic" placeholder="e.g., The Future of AI in SEO" />
                  {state.errors?.topic && <p className="text-sm text-destructive">{state.errors.topic[0]}</p>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="keywords">Keywords</Label>
                  <Input id="keywords" name="keywords" placeholder="e.g., AI, SEO, predictive analytics" />
                  {state.errors?.keywords && <p className="text-sm text-destructive">{state.errors.keywords[0]}</p>}
                </div>
                
                <div className="grid gap-2">
                    <Label htmlFor="length">Length</Label>
                    <Select name="length" defaultValue="Medium">
                        <SelectTrigger id="length"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Short">Short (~500 words)</SelectItem>
                            <SelectItem value="Medium">Medium (~1000 words)</SelectItem>
                            <SelectItem value="Long">Long (~2000 words)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <SubmitButton />
              </CardContent>
            </Card>
          </form>
        </div>
        <div className="lg:col-span-2">
            <SavedContentList />
        </div>
      </div>
    </div>
  )
}
