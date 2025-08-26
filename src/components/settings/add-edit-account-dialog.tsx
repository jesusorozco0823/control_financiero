
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { addAccount, updateAccount } from "@/lib/firestore-service";
import type { Account } from "@/lib/types";
import { auth } from "@/lib/firebase";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

const accountSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio."),
  type: z.enum(["Bank", "Cash", "Card"], { required_error: "Debe seleccionar un tipo de cuenta." }),
});

type AddEditAccountDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: () => void;
  account: Account | null;
};

export function AddEditAccountDialog({ isOpen, onOpenChange, onSave, account }: AddEditAccountDialogProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof accountSchema>>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: "",
      type: "Bank",
    },
  });
  
  const { formState: { isSubmitting } } = form;

  useEffect(() => {
    if (account) {
      form.reset(account);
    } else {
      form.reset({ name: "", type: "Bank" });
    }
  }, [account, form]);

  const onSubmit = async (values: z.infer<typeof accountSchema>) => {
    const user = auth.currentUser;
    if (!user) {
      toast({ variant: "destructive", title: "Error", description: "Debes iniciar sesión." });
      return;
    }

    try {
      if (account) {
        await updateAccount(user.uid, account.id, values);
        toast({ title: "Éxito", description: "Cuenta actualizada correctamente." });
      } else {
        await addAccount(user.uid, values);
        toast({ title: "Éxito", description: "Cuenta añadida correctamente." });
      }
      onSave();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: `No se pudo guardar la cuenta. ${error instanceof Error ? error.message : ""}`,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{account ? 'Editar Cuenta' : 'Añadir Nueva Cuenta'}</DialogTitle>
          <DialogDescription>
            {account ? 'Modifica los detalles de tu cuenta.' : 'Añade una nueva cuenta para rastrear tus finanzas.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre de la Cuenta</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej. Banco Principal" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Cuenta</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un tipo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Bank">Cuenta Bancaria</SelectItem>
                      <SelectItem value="Card">Tarjeta</SelectItem>
                      <SelectItem value="Cash">Efectivo</SelectItem>
                    </SelectContent>
                  </Select>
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

    