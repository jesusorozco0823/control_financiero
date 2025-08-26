import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { categories, accounts } from "@/lib/data";
import { MoreHorizontal, PlusCircle, User, ListTodo, Landmark } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, categories, and preferences.
        </p>
      </div>

      <Tabs defaultValue="categories" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile"><User className="mr-2 h-4 w-4"/>Profile</TabsTrigger>
          <TabsTrigger value="categories"><ListTodo className="mr-2 h-4 w-4"/>Categories</TabsTrigger>
          <TabsTrigger value="accounts"><Landmark className="mr-2 h-4 w-4"/>Accounts</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Profile Settings</CardTitle>
              <CardDescription>This is where you would manage your profile information.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Profile management features are not yet implemented.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-headline">Transaction Categories</CardTitle>
                  <CardDescription>Organize your income and expenses.</CardDescription>
                </div>
                <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/>Add Category</Button>
              </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-semibold mb-2">Income</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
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
                        <h3 className="font-semibold mb-2">Expenses</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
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
                    <CardTitle className="font-headline">Financial Accounts</CardTitle>
                    <CardDescription>Manage your bank accounts, credit cards, and cash.</CardDescription>
                </div>
                <Button size="sm"><PlusCircle className="mr-2 h-4 w-4"/>Add Account</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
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
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Delete</DropdownMenuItem>
            </DropdownMenuContent>
      </DropdownMenu>
    )
}
