
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { addTransaction, updateTransaction } from "@/lib/firestore-service";
import type { Transaction, Category, Account } from "@/lib/types";
import { auth } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { Loader2, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";

const transactionSchema = z.object({
  description: z.string().min(1, "La descripción es obligatoria."),
  amount: z.coerce.number().positive("El monto debe ser un número positivo."),
  date: z.string().min(1, "La fecha es obligatoria."),
  type: z.enum(["income", "expense"], { required_error: "Debe seleccionar un tipo." }),
  category: z.string().min(1, "La categoría es obligatoria."),
  account: z.string().min(1,"La cuenta es obligatoria."),
});

type AddEditTransactionDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: () => void;
  transaction?: Transaction | null;
  categories: Category[];
  accounts: Account[];
};

export function AddEditTransactionDialog({ isOpen, onOpenChange, onSave, transaction, categories, accounts }: AddEditTransactionDialogProps) {
  const { toast } = useToast();
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);

  const form = useForm<z.infer<typeof transactionSchema>>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      description: "",
      amount: 0,
      date: format(new Date(), 'yyyy-MM-dd'),
      type: "expense",
      category: "",
      account: "",
    },
  });

  const { formState: { isSubmitting }, watch } = form;
  const transactionType = watch("type");

  useEffect(() => {
    if (transaction) {
      form.reset({
          ...transaction,
          date: transaction.date ? format(new Date(transaction.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
      });
    } else {
      form.reset({
        description: "",
        amount: 0,
        date: format(new Date(), 'yyyy-MM-dd'),
        type: "expense",
        category: "",
        account: "",
      });
    }
  }, [transaction, form]);
  
  useEffect(() => {
    setFilteredCategories(categories.filter(c => c.type === transactionType));
    // Reset category if it's not valid for the new type
    const currentCategory = form.getValues("category");
    if (currentCategory && !categories.some(c => c.name === currentCategory && c.type === transactionType)) {
      form.setValue("category", "");
    }
  }, [transactionType, categories, form]);

  const onSubmit = async (values: z.infer<typeof transactionSchema>) => {
    const user = auth.currentUser;
    if (!user) {
      toast({ variant: "destructive", title: "Error", description: "Debes iniciar sesión." });
      return;
    }

    try {
      if (transaction) {
        await updateTransaction(user.uid, transaction.id!, values);
        toast({ title: "Éxito", description: "Transacción actualizada correctamente." });
      } else {
        await addTransaction(user.uid, values);
        toast({ title: "Éxito", description: "Transacción añadida correctamente." });
      }
      onSave();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: `No se pudo guardar la transacción. ${error instanceof Error ? error.message : ""}`,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{transaction ? 'Editar Transacción' : 'Añadir Nueva Transacción'}</DialogTitle>
          <DialogDescription>
            {transaction ? 'Modifica los detalles de tu transacción.' : 'Añade una nueva transacción para rastrear tus finanzas.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="expense" />
                        </FormControl>
                        <FormLabel className="font-normal">Gasto</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="income" />
                        </FormControl>
                        <FormLabel className="font-normal">Ingreso</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej. Café con amigos" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Monto</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="0.00" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                    <FormItem className="flex flex-col">
                    <FormLabel>Fecha</FormLabel>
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
            <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Categoría</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Seleccione una categoría" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {filteredCategories.map(cat => (
                                <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="account"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Cuenta</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Seleccione una cuenta" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {accounts.map(acc => (
                                <SelectItem key={acc.id} value={acc.name}>{acc.name}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Guardar
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
