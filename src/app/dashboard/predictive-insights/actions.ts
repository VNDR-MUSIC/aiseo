'use server'

import { generatePredictiveInsights, type GeneratePredictiveInsightsInput, type GeneratePredictiveInsightsOutput } from '@/ai/flows/generate-predictive-insights'

const seoData = [
  { month: "Jan", organic: 186, paid: 80 },
  { month: "Feb", organic: 305, paid: 200 },
  { month: "Mar", organic: 237, paid: 120 },
  { month: "Apr", organic: 73, paid: 190 },
  { month: "May", organic: 209, paid: 130 },
  { month: "Jun", organic: 214, paid: 140 },
]

const geoData = [
    { country: "USA", users: 2134 },
    { country: "UK", users: 1892 },
    { country: "Germany", users: 1523 },
    { country: "Canada", users: 1245 },
    { country: "France", users: 978 },
    { country: "Japan", users: 850 },
    { country: "India", users: 765 },
]

const audienceData = [
  { date: "24-01-01", new: 52, returning: 120 },
  { date: "24-01-08", new: 65, returning: 145 },
  { date: "24-01-15", new: 78, returning: 150 },
  { date: "24-01-22", new: 90, returning: 180 },
  { date: "24-01-29", new: 110, returning: 175 },
  { date: "24-02-05", new: 95, returning: 210 },
];

type FormState = {
    data: GeneratePredictiveInsightsOutput | null;
    error: string | null;
}

export async function getInsights(prevState: FormState, formData: FormData): Promise<FormState> {
  const dataForAnalysis: GeneratePredictiveInsightsInput = {
    seoData: JSON.stringify(seoData),
    geoData: JSON.stringify(geoData),
    agoData: JSON.stringify(audienceData),
  }

  try {
    const result = await generatePredictiveInsights(dataForAnalysis)
    if (result.predictiveInsights) {
        return { data: result, error: null }
    }
    return { data: null, error: 'Could not generate insights from the data.' }
  } catch (e) {
    console.error(e)
    return { data: null, error: 'An unexpected error occurred while generating insights.' }
  }
}
