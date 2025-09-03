'use server';

/**
 * @fileOverview Flow for generating a personal journey story based on experience timeline.
 *
 * - generatePersonalJourney - A function that generates the personal journey story.
 * - GeneratePersonalJourneyInput - The input type for the generatePersonalJourney function.
 * - GeneratePersonalJourneyOutput - The return type for the generatePersonalJourney function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalJourneyInputSchema = z.object({
  experienceTimeline: z
    .string()
    .describe('A description of the user\'s experience timeline.'),
});
export type GeneratePersonalJourneyInput = z.infer<typeof GeneratePersonalJourneyInputSchema>;

const GeneratePersonalJourneyOutputSchema = z.object({
  personalJourneyStory: z
    .string()
    .describe('The generated personal journey story based on the experience timeline.'),
});
export type GeneratePersonalJourneyOutput = z.infer<typeof GeneratePersonalJourneyOutputSchema>;

export async function generatePersonalJourney(
  input: GeneratePersonalJourneyInput
): Promise<GeneratePersonalJourneyOutput> {
  return generatePersonalJourneyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalJourneyPrompt',
  input: {schema: GeneratePersonalJourneyInputSchema},
  output: {schema: GeneratePersonalJourneyOutputSchema},
  prompt: `You are an expert storyteller who can craft compelling personal journey narratives.

  Based on the provided experience timeline, create an engaging and inspiring personal journey story.

  Experience Timeline: {{{experienceTimeline}}}
  `,
});

const generatePersonalJourneyFlow = ai.defineFlow(
  {
    name: 'generatePersonalJourneyFlow',
    inputSchema: GeneratePersonalJourneyInputSchema,
    outputSchema: GeneratePersonalJourneyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
