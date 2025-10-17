'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { getInsights } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Wand2, Lightbulb } from 'lucide-react'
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
  const initialState = { data: null, error: null }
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
    <div className="grid gap-8">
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
      
      {state.data?.predictiveInsights && (
        <div className="grid gap-6">
            <div className="space-y-2 text-center">
                 <h2 className="font-headline text-2xl font-bold tracking-tight text-accent">AI-Generated Insights</h2>
                <p className="text-muted-foreground">
                    Here's what the AI discovered in your data.
                </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {state.data.predictiveInsights.map((insight, index) => (
                    <Card key={index} className="flex flex-col bg-card/50">
                        <CardHeader className="flex flex-row items-start gap-4">
                            <div className="bg-accent/20 text-accent p-3 rounded-full">
                                <Lightbulb className="w-6 h-6" />
                            </div>
                            <div>
                                <CardTitle className="font-headline text-lg">{insight.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow flex flex-col gap-4">
                           <div className="flex-grow">
                             <h4 className="font-semibold text-muted-foreground text-sm mb-1">Explanation</h4>
                             <p className="text-sm">{insight.explanation}</p>
                           </div>
                           <div className="rounded-md bg-secondary/80 p-3 border-l-4 border-accent">
                                <h4 className="font-semibold text-accent text-sm mb-1">Actionable Advice</h4>
                                <p className="text-sm">{insight.actionableAdvice}</p>
                           </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      )}
    </div>
  )
}
