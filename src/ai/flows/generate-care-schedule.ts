'use server';

/**
 * @fileOverview Generates a daily care schedule for a dog based on its age.
 *
 * - generateCareSchedule - A function that generates the care schedule.
 * - GenerateCareScheduleInput - The input type for the generateCareSchedule function.
 * - GenerateCareScheduleOutput - The return type for the generateCareSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCareScheduleInputSchema = z.object({
  dogAgeYears: z.number().describe('The age of the dog in years.'),
  dogAgeMonths: z.number().describe('The age of the dog in months.'),
});
export type GenerateCareScheduleInput = z.infer<typeof GenerateCareScheduleInputSchema>;

const GenerateCareScheduleOutputSchema = z.object({
  schedule: z.string().describe('The generated daily care schedule for the dog.'),
});
export type GenerateCareScheduleOutput = z.infer<typeof GenerateCareScheduleOutputSchema>;

export async function generateCareSchedule(input: GenerateCareScheduleInput): Promise<GenerateCareScheduleOutput> {
  return generateCareScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCareSchedulePrompt',
  input: {schema: GenerateCareScheduleInputSchema},
  output: {schema: GenerateCareScheduleOutputSchema},
  prompt: `You are an expert in dog care.

  Based on the age of the dog, generate a daily care schedule.

  If the dog is a puppy (less than 1 year old), the schedule should include frequent walks, playtime, and weekly baths.
  If the dog is an adult (1-7 years old), the schedule should include 1 walk/day, biweekly bath, and moderate play.
  If the dog is a senior (over 7 years old), the schedule should include light activity and monthly bath.

  Dog Age in Years: {{{dogAgeYears}}}
  Dog Age in Months: {{{dogAgeMonths}}}

  Ensure the schedule is clear, concise, and easy to follow. Return the schedule as a text string.
  `,
});

const generateCareScheduleFlow = ai.defineFlow(
  {
    name: 'generateCareScheduleFlow',
    inputSchema: GenerateCareScheduleInputSchema,
    outputSchema: GenerateCareScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
