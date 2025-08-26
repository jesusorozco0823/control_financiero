
"use client";

import { useState, useEffect } from "react";
import { collection, query, getDocs } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Goal, PlusCircle, TrendingUp, CircleHelp, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SavingsGoal } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";


export default function SavingsGoalsPage() {
    const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGoals = async () => {
            const user = auth.currentUser;
            if (user) {
                try {
                    const q = query(collection(db, `users/${user.uid}/savingsGoals`));
                    const querySnapshot = await getDocs(q);
                    const goalsData = querySnapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data()
                    })) as SavingsGoal[];
                    // Sort goals by month descending for display
                    goalsData.sort((a, b) => new Date(b.month).getTime() - new Date(a.month).getTime());
                    setSavingsGoals(goalsData);
                } catch (error) {
                    console.error("Error fetching savings goals: ", error);
                }
            }
            setLoading(false);
        };
        
        const unsubscribe = auth.onAuthStateChanged(user => {
            if (user) {
                fetchGoals();
            } else {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const currentGoal = savingsGoals.length > 0 ? savingsGoals[0] : null;
    const progress = currentGoal ? (currentGoal.actualSaved / currentGoal.goalAmount) * 100 : 0;
  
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

    if (loading) {
        return <GoalsSkeleton/>
    }

    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="font-headline text-2xl font-bold tracking-tight">Metas de Ahorro</h1>
          <p className="text-muted-foreground">
            Establece y sigue tus metas de ahorro mensuales para construir un mejor futuro financiero.
          </p>
        </div>
        
        {savingsGoals.length === 0 ? (
            <Card className="text-center py-12">
                <CardHeader>
                    <CardTitle className="font-headline">No se Encontraron Metas de Ahorro</CardTitle>
                    <CardDescription>Empieza creando tu primera meta de ahorro.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button><PlusCircle className="mr-2 h-4 w-4"/>Crear Nueva Meta</Button>
                </CardContent>
            </Card>
        ) : (
            <>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="font-headline flex items-center gap-2">
                                        <Goal /> Meta del Mes Actual
                                        </CardTitle>
                                        <CardDescription>Tu progreso de ahorro para {currentGoal?.month}.</CardDescription>
                                    </div>
                                    <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/>Editar Meta</Button>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-baseline">
                                    <p className="text-2xl font-bold">${currentGoal?.actualSaved.toLocaleString()}</p>
                                    <p className="text-muted-foreground">de ${currentGoal?.goalAmount.toLocaleString()}</p>
                                </div>
                                <Progress value={progress} />
                                <div className="text-xs text-muted-foreground flex justify-between">
                                    <span>{progress.toFixed(0)}% completado</span>
                                    <span>{currentGoal && currentGoal.goalAmount - currentGoal.actualSaved > 0 ? `$${(currentGoal.goalAmount - currentGoal.actualSaved).toLocaleString()} para alcanzar` : "¡Meta alcanzada!"}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline flex items-center gap-2">
                                    <TrendingUp/>
                                    Sugerencia de Meta
                                </CardTitle>
                                {currentGoal && <CardDescription>Basado en tus ingresos de ${currentGoal.monthlyIncome.toLocaleString()}.</CardDescription>}
                            </CardHeader>
                            <CardContent>
                                {currentGoal ? (
                                    <div className="space-y-2 text-sm">
                                        <p>Mínimo (10%): <span className="font-semibold">${(currentGoal.monthlyIncome * 0.1).toLocaleString()}</span></p>
                                        <p>Ideal (20%): <span className="font-semibold">${(currentGoal.monthlyIncome * 0.2).toLocaleString()}</span></p>
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">No hay datos de ingresos disponibles.</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Historial de Ahorros</CardTitle>
                        <CardDescription>Revisa tu rendimiento pasado y mantente motivado.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Mes</TableHead>
                                    <TableHead>Meta</TableHead>
                                    <TableHead>Ahorrado</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Cumplimiento</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {savingsGoals.map(goal => {
                                    const compliance = goal.goalAmount > 0 ? (goal.actualSaved / goal.goalAmount) * 100 : 100;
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
            </>
        )}
      </div>
    );
}
  

function GoalsSkeleton() {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <Skeleton className="h-8 w-48 mb-2" />
                <Skeleton className="h-4 w-80" />
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Skeleton className="h-48" />
                </div>
                <div>
                    <Skeleton className="h-48" />
                </div>
            </div>
            <Skeleton className="h-80" />
        </div>
    )
}

    
