
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, ArrowUpDown, Shield, User, Power, PowerOff } from "lucide-react"
import { cn } from "@/lib/utils"
import type { AppUser } from "@/lib/types"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { DeleteConfirmationDialog } from "@/components/shared/delete-confirmation-dialog"
import { userService } from "@/services/user-service"

type ActionsCellProps = {
  row: any;
  onUserUpdate: () => void;
}

const ActionsCell: React.FC<ActionsCellProps> = ({ row, onUserUpdate }) => {
    const user = row.original as AppUser;
    const { toast } = useToast();
    const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false);
    const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);

    const newRole = user.role === 'admin' ? 'user' : 'admin';
    const newStatus = user.status === 'active' ? 'disabled' : 'active';
    const newStatusText = user.status === 'active' ? 'Desactivar' : 'Activar';

    const handleRoleChange = async () => {
        try {
            await userService.updateUser(user.id, { role: newRole });
            toast({ title: "Éxito", description: `Rol de ${user.email} actualizado a ${newRole}.` });
            onUserUpdate();
        } catch (error) {
            toast({ variant: "destructive", title: "Error", description: "No se pudo cambiar el rol del usuario." });
        } finally {
            setIsRoleDialogOpen(false);
        }
    };
    
    const handleStatusChange = async () => {
         try {
            await userService.updateUser(user.id, { status: newStatus });
            toast({ title: "Éxito", description: `Estado de ${user.email} actualizado a ${newStatus}.` });
            onUserUpdate();
        } catch (error) {
            toast({ variant: "destructive", title: "Error", description: "No se pudo cambiar el estado del usuario." });
        } finally {
            setIsStatusDialogOpen(false);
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
                    <DropdownMenuItem
                        onClick={() => navigator.clipboard.writeText(String(user.id))}
                    >
                        Copiar ID de usuario
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setIsRoleDialogOpen(true)}>
                        {user.role === 'admin' ? <User className="mr-2 h-4 w-4" /> : <Shield className="mr-2 h-4 w-4" />}
                        Cambiar a {newRole}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setIsStatusDialogOpen(true)}>
                        {user.status === 'active' ? <PowerOff className="mr-2 h-4 w-4 text-destructive" /> : <Power className="mr-2 h-4 w-4 text-success" />}
                         {newStatusText} usuario
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

             <DeleteConfirmationDialog
                isOpen={isRoleDialogOpen}
                onOpenChange={setIsRoleDialogOpen}
                onConfirm={handleRoleChange}
                title={`Cambiar rol a ${newRole}`}
                itemName={`el rol para el usuario ${user.email}`}
                confirmText="Sí, cambiar rol"
            />
            
            <DeleteConfirmationDialog
                isOpen={isStatusDialogOpen}
                onOpenChange={setIsStatusDialogOpen}
                onConfirm={handleStatusChange}
                title={`${newStatusText} usuario`}
                itemName={`la cuenta del usuario ${user.email}`}
                confirmText={`Sí, ${newStatusText}`}
            />
        </>
    )
}


export const columns: ColumnDef<AppUser>[] = [
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "displayName",
     header: "Nombre de Usuario",
     cell: ({ row }) => row.original.name, // JSONPlaceholder uses 'name'
  },
  {
    accessorKey: "role",
    header: "Rol",
    cell: ({ row }) => {
      const role = row.getValue("role") as string;
      return <Badge variant={role === 'admin' ? 'default' : 'secondary'}>{role}</Badge>
    }
  },
  {
    accessorKey: "status",
    header: "Estado",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return <Badge variant={status === 'active' ? 'success' : 'destructive'}>{status === 'active' ? 'activo' : 'desactivado'}</Badge>
    }
  },
  {
    accessorKey: "lastLogin",
    header: "Último Acceso",
  },
  {
    id: "actions",
    cell: ({ row, table }) => {
       const { onUserUpdate } = table.options.meta as any;
       return <ActionsCell row={row} onUserUpdate={onUserUpdate} />
    },
  },
]
