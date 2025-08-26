
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { addCategory, updateCategory } from "@/lib/firestore-service";
import type { Category } from "@/lib/types";
import { auth } from "@/lib/firebase";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

const categorySchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio."),
  type: z.enum(["income", "expense"], { required_error: "Debe seleccionar un tipo." }),
});

type AddEditCategoryDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: () => void;
  category: Category | null;
};

export function AddEditCategoryDialog({ isOpen, onOpenChange, onSave, category }: AddEditCategoryDialogProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof categorySchema>>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
      type: "expense",
    },
  });

  const { formState: { isSubmitting } } = form;

  useEffect(() => {
    if (category) {
      form.reset(category);
    } else {
      form.reset({ name: "", type: "expense" });
    }
  }, [category, form]);

  const onSubmit = async (values: z.infer<typeof categorySchema>) => {
    const user = auth.currentUser;
    if (!user) {
      toast({ variant: "destructive", title: "Error", description: "Debes iniciar sesión." });
      return;
    }

    try {
      if (category) {
        await updateCategory(user.uid, category.id!, values);
        toast({ title: "Éxito", description: "Categoría actualizada correctamente." });
      } else {
        await addCategory(user.uid, values);
        toast({ title: "Éxito", description: "Categoría añadida correctamente." });
      }
      onSave();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: `No se pudo guardar la categoría. ${error instanceof Error ? error.message : ""}`,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{category ? 'Editar Categoría' : 'Añadir Nueva Categoría'}</DialogTitle>
          <DialogDescription>
            {category ? 'Modifica los detalles de tu categoría.' : 'Añade una nueva categoría para organizar tus transacciones.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre de la Categoría</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej. Comida" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Tipo</FormLabel>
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

    