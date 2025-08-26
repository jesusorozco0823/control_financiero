"use client";

import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { DataTable } from '@/components/transactions/data-table';
import { columns } from '@/components/transactions/columns';
import type { Transaction } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTransactions = async () => {
            const user = auth.currentUser;
            if (user) {
                try {
                    const q = query(collection(db, `users/${user.uid}/transactions`));
                    const querySnapshot = await getDocs(q);
                    const transactionsData = querySnapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data()
                    })) as Transaction[];
                    setTransactions(transactionsData);
                } catch (error) {
                    console.error("Error fetching transactions: ", error);
                    // Handle error appropriately, e.g., show a toast notification
                }
            }
            setLoading(false);
        };

        fetchTransactions();
    }, []);

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="font-headline text-2xl font-bold tracking-tight">Transacciones</h1>
                <p className="text-muted-foreground">
                    Visualiza y gestiona todos tus ingresos y gastos.
                </p>
            </div>
            {loading ? (
                <div className="rounded-lg border bg-card p-4 space-y-4">
                    <Skeleton className="h-10 w-1/3" />
                    <Skeleton className="h-48 w-full" />
                    <div className="flex justify-end gap-2">
                       <Skeleton className="h-10 w-24" />
                       <Skeleton className="h-10 w-24" />
                    </div>
                </div>
            ) : (
                <DataTable columns={columns} data={transactions} />
            )}
        </div>
    );
}
