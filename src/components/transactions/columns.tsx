"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Transaction } from "@/lib/types"

export const columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "date",
    header: "Fecha",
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
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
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
]
