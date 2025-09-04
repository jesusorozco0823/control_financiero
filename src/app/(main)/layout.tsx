'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarMenuSkeleton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  ArrowRightLeft,
  Wand2,
  Settings,
  Shield,
  LogOut,
  Goal,
  LineChart,
  Server,
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { UserNav } from '@/components/shared/user-nav';
import { auth } from '@/lib/firebase';
import { signOut, onAuthStateChanged, User } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { onUserDocumentChange } from '@/lib/firestore-service';
import type { AppUser } from '@/lib/types';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState<AppUser['role'] | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push('/');
        return;
      }
      
      setUser(user);
      setIsLoading(true); // Start loading when user is found

      // Set up a real-time listener for the user's document
      const unsubscribeUserDoc = onUserDocumentChange(user.uid, (userData) => {
        if (userData) {
          setUserRole(userData.role);
        } else {
          // Handle case where user document might not exist yet or is deleted
          setUserRole('user');
        }
        setIsLoading(false);
      });

      // Cleanup function for the user document listener
      return () => {
        unsubscribeUserDoc();
      };
    });

    // Cleanup function for the auth state listener
    return () => unsubscribeAuth();
  }, [router]);


  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Sesión Cerrada",
        description: "Has cerrado sesión exitosamente.",
      });
      router.push('/');
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error al Cerrar Sesión",
        description: "Algo salió mal. Por favor, inténtalo de nuevo.",
      });
    }
  };

  const navItems = [
    { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
    { href: '/transactions', label: 'Transacciones', icon: ArrowRightLeft },
    { href: '/goals', label: 'Metas de Ahorro', icon: Goal },
    { href: '/budget-tool', label: 'Presupuesto IA', icon: Wand2 },
    { href: '/reports', label: 'Reportes', icon: LineChart },
    { href: '/api-demo', label: 'Demo API', icon: Server },
    { href: '/settings', label: 'Configuración', icon: Settings },
    { href: '/admin/users', label: 'Gestionar Usuarios', icon: Shield, adminOnly: true },
  ].filter(item => !item.adminOnly || (item.adminOnly && userRole === 'admin'));

  if (isLoading || !user) {
    return (
        <div className="flex min-h-screen">
            <div className="hidden md:flex flex-col gap-4 border-r p-2 bg-card" style={{ width: '16rem' }}>
                <div className="flex items-center gap-2 p-2">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <div className="flex flex-col gap-1">
                        <Skeleton className="h-4 w-24" />
                    </div>
                </div>
                <div className="flex flex-col gap-2 p-2">
                    {[...Array(6)].map((_, i) => <SidebarMenuSkeleton key={i} showIcon />)}
                </div>
            </div>
            <div className="flex-1 p-6">
                <Skeleton className="h-8 w-48 mb-6" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Goal className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <h2 className="font-headline text-lg font-semibold text-primary">
                FinTrack Lite
              </h2>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  onClick={() => router.push(item.href)}
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <div className="mt-auto p-4">
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={handleLogout}>
                        <LogOut/>
                        <span>Cerrar Sesión</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </div>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1">
                <h1 className="font-headline text-lg font-semibold">
                    {navItems.find(item => pathname.startsWith(item.href))?.label}
                </h1>
            </div>
            <UserNav user={user} role={userRole} />
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
