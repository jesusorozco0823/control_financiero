
"use client";

import { useState, useEffect } from 'react';
import { collection, query, getDocs } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import ReportsClient from "@/components/reports/reports-client";
import { Skeleton } from '@/components/ui/skeleton';
import type { Transaction } from "@/lib/types";

export default function ReportsPage() {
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
          console.error("Error fetching transactions for reports: ", error);
        }
      }
      setLoading(false);
    };
    
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) {
        fetchTransactions();
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);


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
