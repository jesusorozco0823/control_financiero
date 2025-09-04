
"use client";

import { useState, useEffect } from 'react';
import { auth } from '@/lib/firebase';
import ReportsClient from "@/components/reports/reports-client";
import { Skeleton } from '@/components/ui/skeleton';
import type { Transaction } from "@/lib/types";
import { transactionService } from '@/services/transaction-service';
import { useToast } from '@/hooks/use-toast';

export default function ReportsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const transactionsData = await transactionService.getTransactions();
        setTransactions(transactionsData);
      } catch (error) {
        console.error("Error fetching transactions for reports: ", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "No se pudieron cargar los datos para los reportes."
        });
      } finally {
        setLoading(false);
      }
    };
    
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) {
        fetchTransactions();
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [toast]);


  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold tracking-tight">Reportes Financieros</h1>
        <p className="text-muted-foreground">
          Analiza tus ingresos, gastos y ahorros a lo largo del tiempo.
        </p>
      </div>
      {loading ? (
        <ReportsSkeleton />
      ) : (
        <ReportsClient data={transactions} />
      )}
    </div>
  );
}


function ReportsSkeleton() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
            <div />
            <Skeleton className="h-10 w-[180px]" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
        </div>
        <Skeleton className="h-80" />
    </div>
  )
}
