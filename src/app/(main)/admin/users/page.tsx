
"use client";

import { useState, useEffect } from "react";
import { DataTable } from "@/components/admin/users-table/data-table";
import { columns } from "@/components/admin/users-table/columns";
import type { AppUser } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { userService } from "@/services/user-service";
import { authService } from "@/services/auth-service";

export default function ManageUsersPage() {
    const [users, setUsers] = useState<AppUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const router = useRouter();
    const { toast } = useToast();
    
    useEffect(() => {
        const currentUser = authService.getCurrentUser();
        if (!currentUser) {
            router.push('/');
            return;
        }

        const currentUserIsAdmin = currentUser.role === 'admin';
        setIsAdmin(currentUserIsAdmin);

        if (!currentUserIsAdmin) {
            setLoading(false);
            return;
        }

        const fetchUsers = async () => {
            try {
                setLoading(true);
                const allUsers = await userService.getUsers();
                setUsers(allUsers);
            } catch(error) {
                console.error("Error fetching users:", error);
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "No se pudieron cargar los usuarios."
                });
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();

    }, [router, toast]);
    
    const handleUserUpdate = async () => {
      try {
        setLoading(true);
        const allUsers = await userService.getUsers();
        setUsers(allUsers);
      } catch (error) {
        console.error("Error re-fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    if (loading) {
        return (
            <div className="rounded-lg border bg-card p-4 space-y-4">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-48 w-full" />
            </div>
        );
    }
    
    if (!isAdmin) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ShieldAlert /> Acceso Denegado</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>No tienes permiso para ver esta página. Por favor, contacta a un administrador.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="font-headline text-2xl font-bold tracking-tight">Gestión de Usuarios</h1>
                <p className="text-muted-foreground">
                    Gestiona los roles, estados y permisos de los usuarios.
                </p>
            </div>
            <DataTable columns={columns} data={users} onUserUpdate={handleUserUpdate} />
        </div>
    );
}
