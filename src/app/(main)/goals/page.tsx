import { Goal, PlusCircle, TrendingUp, CircleHelp, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { savingsGoals } from "@/lib/data";

export default function SavingsGoalsPage() {
    const currentGoal = savingsGoals[0]; // Mocking the current goal
    const progress = (currentGoal.actualSaved / currentGoal.goalAmount) * 100;
  
    const getStatusIcon = (status: 'achieved' | 'pending' | 'missed') => {
        switch (status) {
          case 'achieved':
            return <CheckCircle className="h-5 w-5 text-success" />;
          case 'pending':
            return <CircleHelp className="h-5 w-5 text-muted-foreground" />;
          case 'missed':
            return <XCircle className="h-5 w-5 text-destructive" />;
        }
      };

    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="font-headline text-2xl font-bold tracking-tight">Savings Goals</h1>
          <p className="text-muted-foreground">
            Set and track your monthly savings goals to build a better financial future.
          </p>
        </div>
  
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="font-headline flex items-center gap-2">
                                <Goal /> Current Month's Goal
                                </CardTitle>
                                <CardDescription>Your savings progress for {currentGoal.month}.</CardDescription>
                            </div>
                            <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/>Edit Goal</Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-baseline">
                             <p className="text-2xl font-bold">${currentGoal.actualSaved.toLocaleString()}</p>
                             <p className="text-muted-foreground">of ${currentGoal.goalAmount.toLocaleString()}</p>
                        </div>
                        <Progress value={progress} />
                        <div className="text-xs text-muted-foreground flex justify-between">
                            <span>{progress.toFixed(0)}% complete</span>
                            <span>{currentGoal.goalAmount - currentGoal.actualSaved > 0 ? `$${(currentGoal.goalAmount - currentGoal.actualSaved).toLocaleString()} to go` : "Goal reached!"}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div>
                 <Card>
                    <CardHeader>
                         <CardTitle className="font-headline flex items-center gap-2">
                            <TrendingUp/>
                            Goal Suggestion
                        </CardTitle>
                         <CardDescription>Based on your income of ${currentGoal.monthlyIncome.toLocaleString()}.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2 text-sm">
                            <p>Minimum (10%): <span className="font-semibold">${(currentGoal.monthlyIncome * 0.1).toLocaleString()}</span></p>
                            <p>Ideal (20%): <span className="font-semibold">${(currentGoal.monthlyIncome * 0.2).toLocaleString()}</span></p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Savings History</CardTitle>
                <CardDescription>Review your past performance and stay motivated.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Month</TableHead>
                            <TableHead>Goal</TableHead>
                            <TableHead>Saved</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Compliance</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {savingsGoals.map(goal => {
                            const compliance = goal.actualSaved / goal.goalAmount * 100;
                            return (
                                <TableRow key={goal.id}>
                                    <TableCell>{goal.month}</TableCell>
                                    <TableCell>${goal.goalAmount.toLocaleString()}</TableCell>
                                    <TableCell>${goal.actualSaved.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            goal.status === 'achieved' ? 'success' 
                                            : goal.status === 'missed' ? 'destructive' 
                                            : 'secondary'
                                        }>{goal.status}</Badge>
                                    </TableCell>
                                    <TableCell className="flex items-center gap-2">
                                        {getStatusIcon(goal.status)}
                                        <span>{compliance.toFixed(0)}%</span>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    );
  }
  