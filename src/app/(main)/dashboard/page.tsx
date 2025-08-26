import { OverviewCard } from '@/components/dashboard/overview-card';
import { EvolutionChart } from '@/components/dashboard/evolution-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { transactions, evolutionData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function DashboardPage() {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  return (
    <div className="flex flex-col gap-6">
       <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
            <h1 className="font-headline text-2xl font-bold tracking-tight">
            Welcome Back!
            </h1>
            <p className="text-muted-foreground">
            Here's a summary of your financial activity.
            </p>
        </div>
        <Button>
            <PlusCircle className="mr-2" />
            New Transaction
        </Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <OverviewCard
          title="Total Income"
          value={`$${totalIncome.toLocaleString()}`}
          icon={TrendingUp}
          description="Total income this month"
        />
        <OverviewCard
          title="Total Expenses"
          value={`$${totalExpenses.toLocaleString()}`}
          icon={TrendingDown}
          description="Total expenses this month"
        />
        <OverviewCard
          title="Balance"
          value={`$${balance.toLocaleString()}`}
          icon={Wallet}
          description="Your current balance"
        />
        <OverviewCard
          title="Savings Goal"
          value="$500 / $1000"
          icon={DollarSign}
          description="Progress towards your goal"
          isProgress
          progress={50}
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
    </div>
  );
}
