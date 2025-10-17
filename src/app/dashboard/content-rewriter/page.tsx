
'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { rewriteArticleAction } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, BookCopy, Wand2 } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useToast } from '@/hooks/use-toast'
import Image from 'next/image'
import { markdown } from 'markdown';

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      Rewrite Article
    </Button>
  )
}

export default function ContentRewriterPage() {
  const initialState = { data: null, error: null, errors: null }
  const [state, formAction] = useFormState(rewriteArticleAction, initialState)
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Rewrite Failed",
        description: state.error,
      })
    }
    if (state.data) {
        toast({
          title: "Article Rewritten!",
          description: "The AI has successfully rewritten the article.",
        })
    }
  }, [state, toast])

  return (
    <div className="grid gap-8">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Article Rewriter</h1>
        <p className="text-muted-foreground">
          Import an article from a URL, and let the AI rewrite it with a fresh perspective and a new image.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <form ref={formRef} action={formAction} className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Rewrite Brief</CardTitle>
                <CardDescription>
                  Provide the URL of the article you want to rewrite and set the parameters.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="url">Article URL</Label>
                  <Input id="url" name="url" placeholder="https://example.com/blog/article" />
                  {state.errors?.url && <p className="text-sm text-destructive">{state.errors.url[0]}</p>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="tone">Tone of Voice (Optional)</Label>
                  <Input id="tone" name="tone" placeholder="e.g., Professional, Casual, Witty" />
                   {state.errors?.tone && <p className="text-sm text-destructive">{state.errors.tone[0]}</p>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="targetAudience">Target Audience (Optional)</Label>
                  <Textarea id="targetAudience" name="targetAudience" placeholder="e.g., Software developers, marketing managers" className="min-h-24"/>
                   {state.errors?.targetAudience && <p className="text-sm text-destructive">{state.errors.targetAudience[0]}</p>}
                </div>
                <SubmitButton />
              </CardContent>
            </Card>
          </form>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Rewritten Content</CardTitle>
              <CardDescription>
                The new article title, content, and generated image will appear here.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {state.data ? (
                <>
                  <div>
                    <Label className="text-sm text-muted-foreground">Generated Image</Label>
                    <div className="relative mt-2 aspect-video w-full overflow-hidden rounded-lg border">
                      <Image src={state.data.imageUrl} alt={state.data.newTitle} fill style={{ objectFit: 'cover' }} />
                    </div>
                  </div>
                   <div>
                    <Label className="text-sm text-muted-foreground">New Title</Label>
                    <h2 className="font-headline text-2xl font-bold">{state.data.newTitle}</h2>
                  </div>
                  <div>
                     <Label className="text-sm text-muted-foreground">Rewritten Content (Markdown)</Label>
                    <div className="prose prose-invert max-w-none mt-2 h-96 overflow-auto rounded-md border bg-secondary/50 p-4" dangerouslySetInnerHTML={{ __html: markdown.toHTML(state.data.rewrittenContent) }} />
                  </div>
                </>
              ) : (
                <div className="flex h-[60vh] flex-col items-center justify-center rounded-md border-2 border-dashed bg-secondary/50 p-8 text-center">
                    <div className="mx-auto bg-primary/20 p-4 rounded-full mb-4">
                        <BookCopy className="size-12 text-accent" />
                    </div>
                    <h3 className="font-headline text-xl font-bold">Waiting for input...</h3>
                    <p className="text-muted-foreground">
                        Your rewritten article will be displayed here once it's generated.
                    </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
