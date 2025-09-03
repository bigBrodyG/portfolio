
'use server';

import { generatePersonalJourney } from '@/ai/flows/generate-personal-journey';

export async function getPersonalJourneyStory(experienceTimeline: string) {
  try {
    const result = await generatePersonalJourney({ experienceTimeline });
    return { story: result.personalJourneyStory, error: null };
  } catch (error) {
    console.error('Error generating personal journey:', error);
    return { story: null, error: 'Failed to generate personal journey. Please try again later.' };
  }
}
