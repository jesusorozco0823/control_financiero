
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { SuggestSavingsGoalsInput, SuggestSavingsGoalsOutput } from "@/ai/flows/suggest-savings-goals";

const formSchema = z.object({
  monthlyIncome: z.coerce.number().positive({ message: "El ingreso mensual debe ser un número positivo." }),
  savingsPercentage: z.coerce.number().min(1, "El porcentaje debe ser al menos 1.").max(100, "El porcentaje no puede ser mayor a 100."),
  spendingHabits: z.string().optional(),
});

type BudgetToolClientProps = {
  getSuggestions: (input: SuggestSavingsGoalsInput) => Promise<{ success: boolean; data?: SuggestSavingsGoalsOutput; error?: string }>;
}

export default function BudgetToolClient({ getSuggestions }: BudgetToolClientProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SuggestSavingsGoalsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      monthlyIncome: 1000,
      savingsPercentage: 20,
      spendingHabits: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResults(null);
    const response = await getSuggestions(values);
    if (response.success && response.data) {
      setResults(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "Error al Generar Sugerencias",
        description: response.error,
      });
    }
    setIsLoading(false);
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Tu Información Financiera</CardTitle>
          <CardDescription>Proporciona tus datos para obtener consejos personalizados.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="monthlyIncome"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Ingreso Mensual ($)</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="p. ej., 3000" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="savingsPercentage"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Porcentaje de Ahorro (%)</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="p. ej., 20" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
              <FormField
                control={form.control}
                name="spendingHabits"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hábitos de Gasto (Opcional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="p. ej., Gasto mucho en salir a cenar, intento ahorrar para unas vacaciones..."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe tus gastos para obtener consejos más personalizados.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generar Sugerencias
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center">
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center gap-4 text-center text-muted-foreground"
            >
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="font-semibold">Nuestra IA está procesando los números...</p>
              <p>Esto puede tardar un momento.</p>
            </motion.div>
          )}
          {results && (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full"
            >
              <Card className="bg-gradient-to-br from-primary/10 to-background">
                <CardHeader>
                  <CardTitle className="font-headline text-primary flex items-center gap-2"><Wand2/> Sugerencias con IA</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold">Tu Meta de Ahorro Personalizada</h3>
                    <p className="text-sm">Tu objetivo es ahorrar: <span className="font-bold">${results.suggestedSavingsGoal.toLocaleString()}</span>/mes</p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Consejos de Presupuesto</h3>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{results.aiSuggestions}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
