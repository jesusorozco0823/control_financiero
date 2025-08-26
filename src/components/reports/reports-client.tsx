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
                    <SelectValue placeholder="Seleccionar período" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="last-7-days">Últimos 7 días</SelectItem>
                    <SelectItem value="last-30-days">Últimos 30 días</SelectItem>
                    <SelectItem value="last-90-days">Últimos 90 días</SelectItem>
                    <SelectItem value="this-year">Este Año</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <OverviewCard
          title="Ingresos Totales"
          value={`$${totalIncome.toLocaleString()}`}
          icon={TrendingUp}
          description="Ingresos en el período seleccionado"
        />
        <OverviewCard
          title="Gastos Totales"
          value={`$${totalExpenses.toLocaleString()}`}
          icon={TrendingDown}
          description="Gastos en el período seleccionado"
        />
        <OverviewCard
          title="Ahorro Neto"
          value={`$${netSavings.toLocaleString()}`}
          icon={Wallet}
          description="Ingresos menos gastos"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Desglose de Gastos</CardTitle>
          <CardDescription>Cómo se distribuyen tus gastos por categoría.</CardDescription>
        </CardHeader>
        <CardContent>
          <CategoryChart data={expenseData} />
        </CardContent>
      </Card>

    </div>
  );
}
