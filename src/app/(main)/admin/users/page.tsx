
"use client";

import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { DataTable } from "@/components/admin/users-table/data-table";
import { columns } from "@/components/admin/users-table/columns";
import type { AppUser } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
// TODO: Connect to Firestore to fetch real user data and check for admin role

export default function ManageUsersPage() {
    const [users, setUsers] = useState<AppUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const usersCollection = collection(db, "users");
                const usersSnapshot = await getDocs(usersCollection);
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
            } catch (error) {
                console.error("Error fetching users: ", error);
                // Optionally, show a toast to the admin
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    // TODO: Add a check to see if the current user is an admin.
    // If not, redirect them or show an "Access Denied" message.

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="font-headline text-2xl font-bold tracking-tight">Gestión de Usuarios</h1>
                <p className="text-muted-foreground">
                    Gestiona los roles, estados y permisos de los usuarios.
                </p>
            </div>
            {loading ? (
                <div className="rounded-lg border bg-card p-4 space-y-4">
                    <Skeleton className="h-10 w-1/3" />
                    <Skeleton className="h-48 w-full" />
                </div>
            ) : (
                <DataTable columns={columns} data={users} />
            )}
        </div>
    );
}
