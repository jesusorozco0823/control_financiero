
"use client";

import { useState, useEffect } from 'react';
import { auth } from '@/lib/firebase';
import { DataTable } from '@/components/transactions/data-table';
import { columns } from '@/components/transactions/columns';
import type { Transaction, Category, Account } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { AddEditTransactionDialog } from '@/components/transactions/add-edit-transaction-dialog';
import { useToast } from '@/hooks/use-toast';
import { transactionService } from '@/services/transaction-service';
import { categoryService } from '@/services/category-service';
import { accountService } from '@/services/account-service';

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { toast } = useToast();
    
    const fetchData = async () => {
        setLoading(true);
        try {
            const [transactionsData, categoriesData, accountsData] = await Promise.all([
                transactionService.getTransactions(),
                categoryService.getCategories(),
                accountService.getAccounts(),
            ]);
            setTransactions(transactionsData);
            setCategories(categoriesData);
            setAccounts(accountsData);
        } catch (error) {
            console.error("Error fetching data:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "No se pudieron cargar los datos necesarios."
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const unsubscribeAuth = auth.onAuthStateChanged(user => {
            if (user) {
                fetchData();
            } else {
                setTransactions([]);
                setCategories([]);
                setAccounts([]);
                setLoading(false);
            }
        });
        return () => unsubscribeAuth();
    }, []);

    const handleSave = () => {
        setIsDialogOpen(false);
        fetchData(); // Re-fetch all data
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div>
                  <h1 className="font-headline text-2xl font-bold tracking-tight">Transacciones</h1>
                  <p className="text-muted-foreground">
                      Visualiza y gestiona todos tus ingresos y gastos.
                  </p>
              </div>
              <Button onClick={() => setIsDialogOpen(true)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Añadir Transacción
              </Button>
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
                <DataTable columns={columns} data={transactions} onTransactionUpdate={handleSave} categories={categories} accounts={accounts} />
            )}
            <AddEditTransactionDialog
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSave={handleSave}
                categories={categories}
                accounts={accounts}
            />
        </div>
    );
}
