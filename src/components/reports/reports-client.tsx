"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { OverviewCard } from "../dashboard/overview-card";
import type { Transaction } from "@/lib/types";
import { CategoryChart } from "./category-chart";

type ReportsClientProps = {
  data: Transaction[];
};

export default function ReportsClient({ data }: ReportsClientProps) {
  const [period, setPeriod] = useState("last-30-days");

  // NOTE: In a real application, data filtering would be more robust.
  // This is a simplified version for demonstration.
  const filteredData = data; // Assuming `data` is pre-filtered for now

  const totalIncome = filteredData
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = filteredData
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  
  const netSavings = totalIncome - totalExpenses;

  const expenseData = filteredData.filter(t => t.type === 'expense');

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div />
        <div className="w-[180px]">
            <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger>
                    <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="last-7-days">Last 7 days</SelectItem>
                    <SelectItem value="last-30-days">Last 30 days</SelectItem>
                    <SelectItem value="last-90-days">Last 90 days</SelectItem>
                    <SelectItem value="this-year">This Year</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <OverviewCard
          title="Total Income"
          value={`$${totalIncome.toLocaleString()}`}
          icon={TrendingUp}
          description="Income in selected period"
        />
        <OverviewCard
          title="Total Expenses"
          value={`$${totalExpenses.toLocaleString()}`}
          icon={TrendingDown}
          description="Expenses in selected period"
        />
        <OverviewCard
          title="Net Savings"
          value={`$${netSavings.toLocaleString()}`}
          icon={Wallet}
          description="Income minus expenses"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Expense Breakdown</CardTitle>
          <CardDescription>How your expenses are distributed across categories.</CardDescription>
        </CardHeader>
        <CardContent>
          <CategoryChart data={expenseData} />
        </CardContent>
      </Card>

    </div>
  );
}
