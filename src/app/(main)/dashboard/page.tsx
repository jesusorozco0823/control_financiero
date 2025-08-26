
"use client";

import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { OverviewCard } from '@/components/dashboard/overview-card';
import { EvolutionChart } from '@/components/dashboard/evolution-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { DollarSign, TrendingUp, TrendingDown, Wallet, PlusCircle } from 'lucide-react';
import { evolutionData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import type { Transaction, SavingsGoal } from '@/lib/types';
import { AddEditTransactionDialog } from "@/components/transactions/add-edit-transaction-dialog";
import { getCategories, getAccounts } from '@/lib/firestore-service';
import type { Category, Account } from '@/lib/types';

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);

  const fetchDependencies = async (userId: string) => {
    try {
      const [categoriesData, accountsData] = await Promise.all([
        getCategories(userId),
        getAccounts(userId),
      ]);
      setCategories(categoriesData);
      setAccounts(accountsData);
    } catch (error) {
      console.error("Error fetching dependencies: ", error);
    }
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
        if (user) {
            setLoading(true);
            fetchDependencies(user.uid);
            
            // Transactions listener
            const transQuery = query(collection(db, `users/${user.uid}/transactions`), orderBy("date", "desc"));
            const unsubscribeTrans = onSnapshot(transQuery, (querySnapshot) => {
              const transactionsData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
              })) as Transaction[];
              setTransactions(transactionsData);
              if (loading) setLoading(false); // Set loading false after first fetch
            }, (error) => {
              console.error("Error fetching transactions: ", error);
              if (loading) setLoading(false);
            });

            // Savings Goals listener
            const goalsQuery = query(collection(db, `users/${user.uid}/savingsGoals`), orderBy("targetDate", "asc"), limit(1));
             const unsubscribeGoals = onSnapshot(goalsQuery, (querySnapshot) => {
                const goalsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })) as SavingsGoal[];
                setSavingsGoals(goalsData);
            }, (error) => {
                console.error("Error fetching savings goals: ", error);
            });

            return () => {
              unsubscribeTrans();
              unsubscribeGoals();
            };
        } else {
            setLoading(false);
            setTransactions([]);
            setSavingsGoals([]);
        }
    });
    
    return () => unsubscribe();
  }, []);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  const currentGoal = savingsGoals.length > 0 ? savingsGoals[0] : null;
  const goalProgress = currentGoal ? (currentGoal.currentAmount / currentGoal.targetAmount) * 100 : 0;

  if (loading) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <Skeleton className="h-8 w-48 mb-2" />
                    <Skeleton className="h-4 w-64" />
                </div>
                <Skeleton className="h-10 w-40" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
            </div>
             <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <div className="lg:col-span-3">
                    <Skeleton className="h-80" />
                </div>
                <div className="lg:col-span-2">
                    <Skeleton className="h-80" />
                </div>
            </div>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
       <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
            <h1 className="font-headline text-2xl font-bold tracking-tight">
            ¡Bienvenido de nuevo!
            </h1>
            <p className="text-muted-foreground">
            Aquí tienes un resumen de tu actividad financiera.
            </p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="mr-2" />
            Nueva Transacción
        </Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <OverviewCard
          title="Ingresos Totales"
          value={`$${totalIncome.toLocaleString()}`}
          icon={TrendingUp}
          description="Ingresos totales este mes"
        />
        <OverviewCard
          title="Gastos Totales"
          value={`$${totalExpenses.toLocaleString()}`}
          icon={TrendingDown}
          description="Gastos totales este mes"
        />
        <OverviewCard
          title="Saldo"
          value={`$${balance.toLocaleString()}`}
          icon={Wallet}
          description="Tu saldo actual"
        />
        <OverviewCard
          title={currentGoal ? currentGoal.name : "Meta de Ahorro"}
          value={currentGoal ? `$${currentGoal.currentAmount.toLocaleString()} / $${currentGoal.targetAmount.toLocaleString()}` : "$0 / $0"}
          icon={DollarSign}
          description={currentGoal ? "Progreso hacia tu meta" : "No hay metas activas"}
          isProgress
          progress={goalProgress}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <EvolutionChart data={evolutionData} />
        </div>
        <div className="lg:col-span-2">
          <RecentTransactions transactions={transactions.slice(0, 5)} />
        </div>
      </div>
      <AddEditTransactionDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={() => setIsDialogOpen(false)}
        categories={categories}
        accounts={accounts}
      />
    </div>
  );
}
