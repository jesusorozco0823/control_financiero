import { DataTable } from '@/components/transactions/data-table';
import { transactions } from '@/lib/data';
import { columns } from '@/components/transactions/columns';

export default function TransactionsPage() {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="font-headline text-2xl font-bold tracking-tight">Transactions</h1>
                <p className="text-muted-foreground">
                    View and manage all your income and expenses.
                </p>
            </div>
            <DataTable columns={columns} data={transactions} />
        </div>
    );
}
