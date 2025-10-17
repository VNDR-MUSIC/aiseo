'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { createBlogPost } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, Sparkles } from 'lucide-radix'
import { useEffect, useRef } from 'react'
import { useToast } from '@/hooks/use-toast'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" disabled={pending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Generate Content
    </Button>
  )
}

export default function ContentGenerationPage() {
  const initialState = { data: null, error: null, errors: null }
  const [state, formAction] = useFormState(createBlogPost, initialState)
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: state.error,
      })
    }
    if(state.data){
        formRef.current?.reset();
    }
  }, [state, toast])

  return (
    <div className="grid gap-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Content Generation</h1>
        <p className="text-muted-foreground">
          Create high-quality, SEO-optimized blog posts and articles in minutes.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <form ref={formRef} action={formAction} className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Content Brief</CardTitle>
                <CardDescription>
                  Provide the AI with details about the content you want to create.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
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
                  <Label htmlFor="targetAudience">Target Audience</Label>
                  <Textarea id="targetAudience" name="targetAudience" placeholder="e.g., Marketing professionals, small business owners" className="min-h-24"/>
                  {state.errors?.targetAudience && <p className="text-sm text-destructive">{state.errors.targetAudience[0]}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="tone">Tone</Label>
                        <Select name="tone" defaultValue="Informative">
                            <SelectTrigger id="tone"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Informative">Informative</SelectItem>
                                <SelectItem value="Persuasive">Persuasive</SelectItem>
                                <SelectItem value="Humorous">Humorous</SelectItem>
                                <SelectItem value="Formal">Formal</SelectItem>
                                <SelectItem value="Casual">Casual</SelectItem>
                            </SelectContent>
                        </Select>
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
                </div>
                <SubmitButton />
              </CardContent>
            </Card>
          </form>
        </div>
        <div className="lg:col-span-2">
            <div className="sticky top-6 grid gap-6">
            {state.data ? (
                <>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-accent">{state.data.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="prose prose-invert max-w-none font-body" dangerouslySetInnerHTML={{ __html: state.data.content.replace(/\n/g, '<br />') }} />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">SEO Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="prose prose-invert max-w-none font-body" dangerouslySetInnerHTML={{ __html: state.data.seoRecommendations.replace(/\n/g, '<br />') }} />
                    </CardContent>
                </Card>
                </>
            ) : (
                <Card className="flex h-[50vh] flex-col items-center justify-center text-center">
                    <CardHeader>
                        <CardTitle className="font-headline">Your Content Awaits</CardTitle>
                        <CardDescription>
                        Fill out the brief and let our AI work its magic.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Sparkles className="size-16 text-muted-foreground/50" />
                    </CardContent>
                </Card>
            )}
            </div>
        </div>
      </div>
    </div>
  )
}
