
"use client";

import { useState, useEffect } from "react";
import { DataTable } from "@/components/admin/users-table/data-table";
import { columns } from "@/components/admin/users-table/columns";
import type { AppUser } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
// TODO: Connect to Firestore to fetch real user data and check for admin role

const sampleUsers: AppUser[] = [
    { uid: '1', email: 'admin@example.com', displayName: 'Admin User', role: 'admin', status: 'active', lastLogin: '2024-07-25' },
    { uid: '2', email: 'user1@example.com', displayName: 'Regular User 1', role: 'user', status: 'active', lastLogin: '2024-07-24' },
    { uid: '3', email: 'user2@example.com', displayName: 'Regular User 2', role: 'user', status: 'disabled', lastLogin: '2024-07-22' },
];

export default function ManageUsersPage() {
    const [users, setUsers] = useState<AppUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching data
        setTimeout(() => {
            setUsers(sampleUsers);
            setLoading(false);
        }, 1000);
    }, []);

    // TODO: Add a check to see if the current user is an admin.
    // If not, redirect them or show an "Access Denied" message.

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="font-headline text-2xl font-bold tracking-tight">User Management</h1>
                <p className="text-muted-foreground">
                    Manage user roles, statuses, and permissions.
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
