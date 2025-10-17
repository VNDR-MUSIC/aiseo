'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { getInsights } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Wand2 } from 'lucide-react'
import { useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" disabled={pending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      Generate Insights
    </Button>
  )
}

export default function PredictiveInsightsPage() {
  const initialState = { message: null, error: null }
  const [state, formAction] = useFormState(getInsights, initialState)
  const { toast } = useToast()

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: state.error,
      })
    }
  }, [state.error, toast])

  return (
    <div className="grid gap-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Predictive Insights</h1>
        <p className="text-muted-foreground">
          Leverage AI to analyze your SEO, GEO, and AGO data for future trends and opportunities.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">AI Analysis</CardTitle>
          <CardDescription>
            Click the button to start the AI generation process. The system uses patterns from your past data to forecast trends.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="flex flex-col items-start gap-4">
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      {state.message && (
        <Card className="bg-gradient-to-br from-card via-accent/20 to-secondary">
          <CardHeader>
            <CardTitle className="font-headline text-accent">Generated Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none">
              <p>{state.message}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
