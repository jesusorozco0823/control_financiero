"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Transaction } from "@/lib/types"

export const columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"))
      const type = row.original.type
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)
 
      return <div className={cn(
          "text-right font-medium",
           type === 'income' ? 'text-green-600' : 'text-red-600'
        )}>{type === 'income' ? `+${formatted}` : `-${formatted}`}</div>
    },
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
        const type = row.getValue("type") as string;
        return <Badge variant={type === 'income' ? 'default' : 'secondary'} className={cn(type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800')}>{type}</Badge>
    }
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "account",
    header: "Account",
  },
]
