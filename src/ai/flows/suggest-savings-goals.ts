'use server';

/**
 * @fileOverview A flow to suggest personalized savings goals based on user income and spending habits.
 *
 * - suggestSavingsGoals - A function that suggests savings goals.
 * - SuggestSavingsGoalsInput - The input type for the suggestSavingsGoals function.
 * - SuggestSavingsGoalsOutput - The return type for the suggestSavingsGoals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSavingsGoalsInputSchema = z.object({
  monthlyIncome: z
    .number()
    .describe('The user`s monthly income.'),
  spendingHabits: z.string().optional().describe('A description of the user`s spending habits.'),
});
export type SuggestSavingsGoalsInput = z.infer<typeof SuggestSavingsGoalsInputSchema>;

const SuggestSavingsGoalsOutputSchema = z.object({
  minimumSavingsGoal: z
    .number()
    .describe('The minimum recommended monthly savings goal (10% of income).'),
  idealSavingsGoal: z
    .number()
    .describe('The ideal recommended monthly savings goal (20% of income).'),
  aiSuggestions: z
    .string()
    .describe('AI-powered suggestions for budget planning tailored to the user`s income and spending habits.'),
});
export type SuggestSavingsGoalsOutput = z.infer<typeof SuggestSavingsGoalsOutputSchema>;

export async function suggestSavingsGoals(input: SuggestSavingsGoalsInput): Promise<SuggestSavingsGoalsOutput> {
  return suggestSavingsGoalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSavingsGoalsPrompt',
  input: {schema: SuggestSavingsGoalsInputSchema},
  output: {schema: SuggestSavingsGoalsOutputSchema},
  prompt: `Based on the user's monthly income of {{{monthlyIncome}}} and the following description of their spending habits:
{{{spendingHabits}}}

Suggest a minimum savings goal (10% of income), an ideal savings goal (20% of income), and AI-powered suggestions for budget planning tailored to their income and spending habits.

Format the output as a JSON object with the following keys:
- minimumSavingsGoal: The minimum recommended monthly savings goal.
- idealSavingsGoal: The ideal recommended monthly savings goal.
- aiSuggestions: AI-powered suggestions for budget planning tailored to the user's income and spending habits.`,
});

const suggestSavingsGoalsFlow = ai.defineFlow(
  {
    name: 'suggestSavingsGoalsFlow',
    inputSchema: SuggestSavingsGoalsInputSchema,
    outputSchema: SuggestSavingsGoalsOutputSchema,
  },
  async input => {
    const minimumSavingsGoal = input.monthlyIncome * 0.1;
    const idealSavingsGoal = input.monthlyIncome * 0.2;

    const {output} = await prompt(input);

    return {
      minimumSavingsGoal,
      idealSavingsGoal,
      aiSuggestions: output?.aiSuggestions || 'No suggestions available.',
    };
  }
);
