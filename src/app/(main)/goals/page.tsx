
"use client";

import { useState, useEffect } from "react";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Goal, PlusCircle, Trash2, Pencil, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { SavingsGoal } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { AddEditGoalDialog } from "@/components/goals/add-edit-goal-dialog";
import { DeleteConfirmationDialog } from "@/components/shared/delete-confirmation-dialog";
import { useToast } from "@/hooks/use-toast";
import { deleteSavingsGoal } from "@/lib/firestore-service";
import { format, differenceInDays, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function SavingsGoalsPage() {
    const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
    const [loading, setLoading] = useState(true);
    const [isGoalDialogOpen, setIsGoalDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
    const [goalToDelete, setGoalToDelete] = useState<SavingsGoal | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(user => {
            if (user) {
                setLoading(true);
                const q = query(collection(db, `users/${user.uid}/savingsGoals`), orderBy("targetDate", "asc"));
                const unsubscribeSnapshot = onSnapshot(q, (querySnapshot) => {
                    const goalsData = querySnapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data()
                    })) as SavingsGoal[];
                    setSavingsGoals(goalsData);
                    setLoading(false);
                }, (error) => {
                    console.error("Error fetching savings goals: ", error);
                    setLoading(false);
                });
                return () => unsubscribeSnapshot();
            } else {
                setLoading(false);
                setSavingsGoals([]);
            }
        });

        return () => unsubscribe();
    }, []);

    const handleOpenGoalDialog = (goal: SavingsGoal | null = null) => {
        setSelectedGoal(goal);
        setIsGoalDialogOpen(true);
    };

    const handleGoalSave = () => {
        setIsGoalDialogOpen(false);
        // Data reloads via onSnapshot
    };

    const handleOpenDeleteDialog = (goal: SavingsGoal) => {
        setGoalToDelete(goal);
        setIsDeleteDialogOpen(true);
    };

    const handleDelete = async () => {
        if (!goalToDelete || !auth.currentUser) return;
        try {
            await deleteSavingsGoal(auth.currentUser.uid, goalToDelete.id!);
            toast({ title: "Éxito", description: "Meta de ahorro eliminada correctamente." });
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "No se pudo eliminar la meta.",
            });
        } finally {
            setIsDeleteDialogOpen(false);
            setGoalToDelete(null);
        }
    };

    if (loading) {
        return <GoalsSkeleton/>
    }

    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-headline text-2xl font-bold tracking-tight">Metas de Ahorro</h1>
            <p className="text-muted-foreground">
              Establece y sigue tus metas de ahorro para construir un mejor futuro financiero.
            </p>
          </div>
          <Button onClick={() => handleOpenGoalDialog()}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Crear Nueva Meta
          </Button>
        </div>
        
        {savingsGoals.length === 0 ? (
            <Card className="text-center py-12 flex flex-col items-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Goal className="h-8 w-8" />
                </div>
                <CardHeader>
                    <CardTitle className="font-headline">No has Creado Ninguna Meta</CardTitle>
                    <CardDescription>Empieza a planificar tu futuro financiero hoy mismo.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={() => handleOpenGoalDialog()}><PlusCircle className="mr-2 h-4 w-4"/>Crear Mi Primera Meta</Button>
                </CardContent>
            </Card>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {savingsGoals.map(goal => <GoalCard key={goal.id} goal={goal} onEdit={handleOpenGoalDialog} onDelete={handleOpenDeleteDialog} />)}
            </div>
        )}

        <AddEditGoalDialog 
            isOpen={isGoalDialogOpen}
            onOpenChange={setIsGoalDialogOpen}
            onSave={handleGoalSave}
            goal={selectedGoal}
        />
        <DeleteConfirmationDialog 
            isOpen={isDeleteDialogOpen}
            onOpenChange={setIsDeleteDialogOpen}
            onConfirm={handleDelete}
            itemName={`la meta "${goalToDelete?.name}"`}
        />
      </div>
    );
}

type GoalCardProps = {
    goal: SavingsGoal;
    onEdit: (goal: SavingsGoal) => void;
    onDelete: (goal: SavingsGoal) => void;
}

function GoalCard({ goal, onEdit, onDelete }: GoalCardProps) {
    const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
    const daysLeft = differenceInDays(parseISO(goal.targetDate), new Date());

    return (
        <Card>
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                         <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Goal className="h-5 w-5" />
                        </div>
                        <CardTitle className="font-headline text-lg">{goal.name}</CardTitle>
                    </div>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Abrir menú</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onEdit(goal)}><Pencil className="mr-2 h-4 w-4" />Editar</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onDelete(goal)} className="text-destructive focus:text-destructive"><Trash2 className="mr-2 h-4 w-4" />Eliminar</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
                <CardDescription>
                   {`Vence el ${format(parseISO(goal.targetDate), "dd 'de' LLLL 'de' yyyy", { locale: es })}`}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-baseline">
                    <p className="text-2xl font-bold">${goal.currentAmount.toLocaleString()}</p>
                    <p className="text-muted-foreground">de ${goal.targetAmount.toLocaleString()}</p>
                </div>
                <Progress value={progress} />
                <div className="text-xs text-muted-foreground flex justify-between">
                    <span>{progress.toFixed(0)}% completado</span>
                     <span>
                        {daysLeft >= 0 ? `${daysLeft} días restantes` : 'Plazo vencido'}
                    </span>
                </div>
            </CardContent>
        </Card>
    )
}
  
function GoalsSkeleton() {
    return (
        <div className="flex flex-col gap-6">
             <div className="flex items-center justify-between">
                <div>
                    <Skeleton className="h-8 w-48 mb-2" />
                    <Skeleton className="h-4 w-80" />
                </div>
                <Skeleton className="h-10 w-36" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-56" />)}
            </div>
        </div>
    )
}
