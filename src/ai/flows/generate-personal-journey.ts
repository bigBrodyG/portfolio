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

const personalStory = `My passion for science and technology truly ignited at the start of high school, when I enrolled at ITIS Leonardo da Vinci, specializing in IT & Telecommunications. Early on, my curiosity for physics and chemistry drove me beyond the classroom, leading me to compete successfully in the Chemistry Olympics, where I ranked 6th in Emilia-Romagna, and in the Archimede Mathematics Games, achieving 1st place in my school.

I have never been satisfied with theory alone. In my second year, I explored the world of embedded systems, creating projects with Arduino, ESP32, and microcontrollers, turning ideas into functional prototypes.

Then I discovered cybersecurity, and everything changed. What began as a school course became a true passion, culminating in a national training camp, where I placed 14th in Italy and earned a Silver Medal at the Olicyber National Finals in Turin. Those four intense days, tackling complex challenges, solidified my drive to grow and excel in a field where innovation and security go hand in hand.

My journey continues to be fueled by exploration, hands-on creation, and competitive achievement, driven by an insatiable desire to learn, build, and shape a safer, more innovative future.`;


export async function generatePersonalJourney(
  input: GeneratePersonalJourneyInput
): Promise<GeneratePersonalJourneyOutput> {
  return generatePersonalJourneyFlow(input);
}

const generatePersonalJourneyFlow = ai.defineFlow(
  {
    name: 'generatePersonalJourneyFlow',
    inputSchema: GeneratePersonalJourneyInputSchema,
    outputSchema: GeneratePersonalJourneyOutputSchema,
  },
  async (input) => {
    // Return the static story instead of generating it.
    return {
      personalJourneyStory: personalStory,
    };
  }
);
