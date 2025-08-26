
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { addSavingsGoal, updateSavingsGoal } from "@/lib/firestore-service";
import type { SavingsGoal } from "@/lib/types";
import { auth } from "@/lib/firebase";
import { useEffect } from "react";
import { Loader2, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";

const goalSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  targetAmount: z.coerce.number().positive("El monto objetivo debe ser positivo."),
  currentAmount: z.coerce.number().min(0, "El monto actual no puede ser negativo."),
  targetDate: z.string().min(1, "La fecha es obligatoria."),
}).refine(data => data.currentAmount <= data.targetAmount, {
    message: "El monto actual no puede ser mayor que el monto objetivo.",
    path: ["currentAmount"],
});

type AddEditGoalDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: () => void;
  goal: SavingsGoal | null;
};

export function AddEditGoalDialog({ isOpen, onOpenChange, onSave, goal }: AddEditGoalDialogProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof goalSchema>>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      name: "",
      targetAmount: 1000,
      currentAmount: 0,
      targetDate: format(new Date(), 'yyyy-MM-dd'),
    },
  });
  
  const { formState: { isSubmitting } } = form;

  useEffect(() => {
    if (goal) {
      form.reset({
        ...goal,
        targetDate: goal.targetDate ? format(new Date(goal.targetDate), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
      });
    } else {
      form.reset({
        name: "",
        targetAmount: 1000,
        currentAmount: 0,
        targetDate: format(new Date(), 'yyyy-MM-dd'),
      });
    }
  }, [goal, form]);

  const onSubmit = async (values: z.infer<typeof goalSchema>) => {
    const user = auth.currentUser;
    if (!user) {
      toast({ variant: "destructive", title: "Error", description: "Debes iniciar sesión." });
      return;
    }

    try {
      if (goal) {
        await updateSavingsGoal(user.uid, goal.id!, values);
        toast({ title: "Éxito", description: "Meta actualizada correctamente." });
      } else {
        await addSavingsGoal(user.uid, values);
        toast({ title: "Éxito", description: "Meta añadida correctamente." });
      }
      onSave();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: `No se pudo guardar la meta. ${error instanceof Error ? error.message : ""}`,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{goal ? 'Editar Meta de Ahorro' : 'Crear Nueva Meta de Ahorro'}</DialogTitle>
          <DialogDescription>
            {goal ? 'Modifica los detalles de tu meta.' : 'Define tu nuevo objetivo financiero.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre de la Meta</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej. Vacaciones a la playa" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="targetAmount"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Monto Objetivo</FormLabel>
                    <FormControl>
                        <Input type="number" step="1" placeholder="1000" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="currentAmount"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Monto Actual</FormLabel>
                    <FormControl>
                        <Input type="number" step="1" placeholder="0" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
             <FormField
                control={form.control}
                name="targetDate"
                render={({ field }) => (
                    <FormItem className="flex flex-col">
                    <FormLabel>Fecha Objetivo</FormLabel>
                    <Popover>
                        <PopoverTrigger asChild>
                        <FormControl>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                            )}
                            >
                            {field.value ? (
                                format(new Date(field.value), "PPP", { locale: es })
                            ) : (
                                <span>Elige una fecha</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                        </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={field.value ? new Date(field.value) : undefined}
                            onSelect={(date) => field.onChange(date ? format(date, 'yyyy-MM-dd') : '')}
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                    <FormMessage />
                    </FormItem>
                )}
                />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Guardar Meta
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
