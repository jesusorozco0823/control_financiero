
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
  savingsPercentage: z
    .number()
    .min(1)
    .max(100)
    .describe('The percentage of income the user wants to save.'),
  spendingHabits: z.string().optional().describe('A description of the user`s spending habits.'),
});
export type SuggestSavingsGoalsInput = z.infer<typeof SuggestSavingsGoalsInputSchema>;

const SuggestSavingsGoalsOutputSchema = z.object({
  suggestedSavingsGoal: z
    .number()
    .describe('The calculated monthly savings goal based on the user`s desired percentage.'),
  aiSuggestions: z
    .string()
    .describe('AI-powered suggestions for budget planning tailored to the user`s income and spending habits, delivered in Spanish.'),
});
export type SuggestSavingsGoalsOutput = z.infer<typeof SuggestSavingsGoalsOutputSchema>;

export async function suggestSavingsGoals(input: SuggestSavingsGoalsInput): Promise<SuggestSavingsGoalsOutput> {
  return suggestSavingsGoalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSavingsGoalsPrompt',
  input: {schema: SuggestSavingsGoalsInputSchema},
  output: {schema: SuggestSavingsGoalsOutputSchema},
  prompt: `Eres un asesor financiero experto. Responde siempre en español.

Basado en el ingreso mensual del usuario de {{{monthlyIncome}}} y su deseo de ahorrar un {{{savingsPercentage}}}%, junto con la siguiente descripción de sus hábitos de gasto:
{{{spendingHabits}}}

Calcula la meta de ahorro mensual sugerida y proporciona sugerencias de planificación presupuestaria impulsadas por IA y adaptadas a sus ingresos y hábitos de gasto.

Formatea la salida como un objeto JSON con las siguientes claves:
- suggestedSavingsGoal: El objetivo de ahorro mensual recomendado.
- aiSuggestions: Sugerencias de planificación presupuestaria impulsadas por IA y adaptadas a los ingresos y hábitos de gasto del usuario.`,
});

const suggestSavingsGoalsFlow = ai.defineFlow(
  {
    name: 'suggestSavingsGoalsFlow',
    inputSchema: SuggestSavingsGoalsInputSchema,
    outputSchema: SuggestSavingsGoalsOutputSchema,
  },
  async input => {
    const suggestedSavingsGoal = input.monthlyIncome * (input.savingsPercentage / 100);

    const {output} = await prompt(input);

    return {
      suggestedSavingsGoal,
      aiSuggestions: output?.aiSuggestions || 'No hay sugerencias disponibles.',
    };
  }
);
