
"use client";

import { useState, useEffect } from "react";
import { collection, query, getDocs } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, User, ListTodo, Landmark } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Category, Account } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { categories as defaultCategories } from "@/lib/data";

export default function SettingsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          // Fetch Categories
          const categoriesQuery = query(collection(db, `users/${user.uid}/categories`));
          const categoriesSnapshot = await getDocs(categoriesQuery);
          const categoriesData = categoriesSnapshot.docs.map(doc => {
            const data = doc.data();
            const defaultCategory = defaultCategories.find(c => c.name === data.name);
            return {
              id: doc.id,
              icon: defaultCategory?.icon || ListTodo,
              ...data
            } as Category;
          });
          setCategories(categoriesData);

          // Fetch Accounts
          const accountsQuery = query(collection(db, `users/${user.uid}/accounts`));
          const accountsSnapshot = await getDocs(accountsQuery);
          const accountsData = accountsSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Account[];
          setAccounts(accountsData);

        } catch (error) {
          console.error("Error fetching settings data: ", error);
        }
      }
      setLoading(false);
    };

    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) {
        fetchData();
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <SettingsSkeleton />;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold tracking-tight">Configuración</h1>
        <p className="text-muted-foreground">
          Gestiona tu cuenta, categorías y preferencias.
        </p>
      </div>

      <Tabs defaultValue="categories" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile"><User className="mr-2 h-4 w-4"/>Perfil</TabsTrigger>
          <TabsTrigger value="categories"><ListTodo className="mr-2 h-4 w-4"/>Categorías</TabsTrigger>
          <TabsTrigger value="accounts"><Landmark className="mr-2 h-4 w-4"/>Cuentas</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Configuración de Perfil</CardTitle>
              <CardDescription>Aquí es donde gestionarías la información de tu perfil.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Las funciones de gestión de perfiles aún no están implementadas.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-headline">Categorías de Transacciones</CardTitle>
                  <CardDescription>Organiza tus ingresos y gastos.</CardDescription>
                </div>
                <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/>Añadir Categoría</Button>
              </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-semibold mb-2">Ingresos</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nombre</TableHead>
                                    <TableHead className="text-right">Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {categories.filter(c => c.type === 'income').map(cat => (
                                    <TableRow key={cat.id}>
                                        <TableCell className="flex items-center gap-2"><cat.icon className="h-4 w-4 text-muted-foreground"/>{cat.name}</TableCell>
                                        <TableCell className="text-right">
                                           <CategoryActions/>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                     <div>
                        <h3 className="font-semibold mb-2">Gastos</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nombre</TableHead>
                                    <TableHead className="text-right">Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {categories.filter(c => c.type === 'expense').map(cat => (
                                    <TableRow key={cat.id}>
                                        <TableCell className="flex items-center gap-2"><cat.icon className="h-4 w-4 text-muted-foreground"/>{cat.name}</TableCell>
                                        <TableCell className="text-right">
                                           <CategoryActions/>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="accounts">
          <Card>
            <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle className="font-headline">Cuentas Financieras</CardTitle>
                    <CardDescription>Gestiona tus cuentas bancarias, tarjetas de crédito y efectivo.</CardDescription>
                </div>
                <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/>Añadir Cuenta</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {accounts.map(acc => (
                        <TableRow key={acc.id}>
                            <TableCell>{acc.name}</TableCell>
                            <TableCell>{acc.type}</TableCell>
                            <TableCell className="text-right">
                                <CategoryActions/>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CategoryActions() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Abrir menú</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem>Editar</DropdownMenuItem>
                <DropdownMenuItem>Eliminar</DropdownMenuItem>
            </DropdownMenuContent>
      </DropdownMenu>
    )
}

function SettingsSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-4 w-64" />
      </div>
      <div className="w-full">
        <Skeleton className="h-10 w-full mb-2 grid grid-cols-3" />
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <Skeleton className="h-6 w-56 mb-2" />
                <Skeleton className="h-4 w-72" />
              </div>
              <Skeleton className="h-9 w-32" />
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Skeleton className="h-5 w-24 mb-2" />
              <Skeleton className="h-32 w-full" />
            </div>
            <div>
              <Skeleton className="h-5 w-24 mb-2" />
              <Skeleton className="h-32 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
