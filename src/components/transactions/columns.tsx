
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Transaction, Category, Account } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { AddEditTransactionDialog } from "./add-edit-transaction-dialog"
import { DeleteConfirmationDialog } from "@/components/shared/delete-confirmation-dialog"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { auth } from "@/lib/firebase"
import { deleteTransaction } from "@/lib/firestore-service"

type ActionsCellProps = {
  row: any;
  onTransactionUpdate: () => void;
  categories: Category[];
  accounts: Account[];
}

const ActionsCell: React.FC<ActionsCellProps> = ({ row, onTransactionUpdate, categories, accounts }) => {
    const transaction = row.original as Transaction;
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const { toast } = useToast();

    const handleDelete = async () => {
        if (!auth.currentUser || !transaction.id) return;
        try {
            await deleteTransaction(auth.currentUser.uid, transaction.id);
            toast({ title: "Éxito", description: "Transacción eliminada correctamente." });
            onTransactionUpdate();
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: `No se pudo eliminar la transacción. ${error instanceof Error ? error.message : ""}`,
            });
        } finally {
            setIsDeleteDialogOpen(false);
        }
    };
    
    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Abrir menú</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setIsDeleteDialogOpen(true)} className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AddEditTransactionDialog 
                isOpen={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                onSave={() => {
                    setIsEditDialogOpen(false);
                    onTransactionUpdate();
                }}
                transaction={transaction}
                categories={categories}
                accounts={accounts}
            />

            <DeleteConfirmationDialog
                isOpen={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                onConfirm={handleDelete}
                itemName={transaction.description}
            />
        </>
    )
}

export const columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "date",
    header: "Fecha",
     cell: ({ row }) => {
      const date = new Date(row.getValue("date"));
      return new Intl.DateTimeFormat('es-ES').format(date);
    },
  },
  {
    accessorKey: "description",
    header: "Descripción",
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Monto</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"))
      const type = row.original.type
      const formatted = new Intl.NumberFormat("es-ES", {
        style: "currency",
        currency: "EUR",
      }).format(amount)
 
      return <div className={cn(
          "text-right font-medium",
           type === 'income' ? 'text-success' : 'text-destructive'
        )}>{type === 'income' ? `+${formatted}` : `-${formatted}`}</div>
    },
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => {
        const type = row.getValue("type") as string;
        return <Badge variant={type === 'income' ? 'success' : 'destructive'}>{type === 'income' ? 'Ingreso' : 'Gasto'}</Badge>
    }
  },
  {
    accessorKey: "category",
    header: "Categoría",
  },
  {
    accessorKey: "account",
    header: "Cuenta",
  },
  {
    id: "actions",
    cell: ({ row, table }) => {
        const { onTransactionUpdate, categories, accounts } = table.options.meta as any;
        return <ActionsCell row={row} onTransactionUpdate={onTransactionUpdate} categories={categories} accounts={accounts} />
    }
  }
]
