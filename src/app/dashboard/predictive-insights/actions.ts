'use server'

import { generatePredictiveInsights, type GeneratePredictiveInsightsInput } from '@/ai/flows/generate-predictive-insights'

type FormState = {
    message: string | null;
    error: string | null;
}

export async function getInsights(prevState: FormState, formData: FormData): Promise<FormState> {
  const mockData: GeneratePredictiveInsightsInput = {
    seoData: JSON.stringify({
      organicTraffic: [
        { month: 'Jan', visits: 1860 },
        { month: 'Feb', visits: 3050 },
        { month: 'Mar', visits: 2370 },
      ],
      topKeywords: ['ai ranking', 'seo insights', 'geo marketing'],
    }),
    geoData: JSON.stringify({
      topCountries: [
        { country: 'USA', users: 2134 },
        { country: 'UK', users: 1892 },
      ],
      regionalGrowth: 'North America shows a 15% increase MoM.',
    }),
    agoData: JSON.stringify({
      audienceGrowth: [
        { week: 1, newUsers: 52 },
        { week: 2, newUsers: 65 },
        { week: 3, newUsers: 90 },
      ],
      engagementRate: '2.5%',
    }),
  }

  try {
    const result = await generatePredictiveInsights(mockData)
    if (result.predictiveInsights) {
        return { message: result.predictiveInsights, error: null }
    }
    return { message: null, error: 'Could not generate insights from the data.' }
  } catch (e) {
    console.error(e)
    return { message: null, error: 'An unexpected error occurred while generating insights.' }
  }
}
