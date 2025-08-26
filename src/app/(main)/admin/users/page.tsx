
"use client";

import { useState, useEffect } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { DataTable } from "@/components/admin/users-table/data-table";
import { columns } from "@/components/admin/users-table/columns";
import type { AppUser } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";
import { getUserRole } from "@/lib/firestore-service";
import { useRouter } from "next/navigation";


export default function ManageUsersPage() {
    const [users, setUsers] = useState<AppUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const router = useRouter();


    useEffect(() => {
        const unsubscribeAuth = auth.onAuthStateChanged(async (user) => {
            if (user) {
                try {
                    const role = await getUserRole(user.uid);
                    if (role !== 'admin') {
                        setIsAdmin(false);
                        setLoading(false);
                        // Optional: redirect non-admins
                        // router.push('/dashboard'); 
                        return;
                    }
                    setIsAdmin(true);

                    const usersCollection = collection(db, "users");
                    const unsubscribeSnapshot = onSnapshot(usersCollection, (usersSnapshot) => {
                        const usersList = usersSnapshot.docs.map(doc => {
                            const data = doc.data();
                            return {
                                uid: doc.id,
                                email: data.email || null,
                                displayName: data.displayName || 'N/A',
                                role: data.role || 'user',
                                status: data.status || 'active',
                                lastLogin: data.lastLogin ? new Date(data.lastLogin.seconds * 1000).toLocaleDateString() : 'N/A',
                            } as AppUser;
                        });
                        setUsers(usersList);
                        setLoading(false);
                    });
                     return () => unsubscribeSnapshot();
                } catch(error) {
                    console.error("Error checking admin status:", error);
                    setIsAdmin(false);
                    setLoading(false);
                }
            } else {
                setLoading(false);
                router.push('/');
            }
        });

         return () => unsubscribeAuth();
    }, [router]);

    const handleUserUpdate = () => {
      // The onSnapshot listener will automatically refresh the data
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

