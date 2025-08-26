import ReportsClient from "@/components/reports/reports-client";
import { transactions } from "@/lib/data";

export default function ReportsPage() {
  // This would typically come from a database query based on the logged-in user
  const reportData = transactions;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold tracking-tight">Financial Reports</h1>
        <p className="text-muted-foreground">
          Analyze your income, expenses, and savings over time.
        </p>
      </div>
      <ReportsClient data={reportData} />
    </div>
  );
}
