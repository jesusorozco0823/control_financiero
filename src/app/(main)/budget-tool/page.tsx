import { suggestSavingsGoals, type SuggestSavingsGoalsInput } from "@/ai/flows/suggest-savings-goals";
import BudgetToolClient from "@/components/budgeting/budget-tool-client";

export default function BudgetToolPage() {
  async function getSuggestions(input: SuggestSavingsGoalsInput) {
    "use server";
    try {
      const results = await suggestSavingsGoals(input);
      return { success: true, data: results };
    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      return { success: false, error: errorMessage };
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold tracking-tight">Herramienta de Presupuesto con IA</h1>
        <p className="text-muted-foreground">
          Obtén metas de ahorro personalizadas y consejos de presupuesto impulsados por IA.
        </p>
      </div>
      <BudgetToolClient getSuggestions={getSuggestions} />
    </div>
  );
}
