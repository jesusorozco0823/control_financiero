import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PiggyBank, Frown } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-center">
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <Frown className="h-10 w-10" />
        </div>
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-6xl">
            404 - Página No Encontrada
        </h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
            ¡Ups! La página que buscas no existe. Puede que haya sido movida o eliminada.
        </p>
        <Button asChild className="mt-8">
            <Link href="/dashboard">Volver al Panel</Link>
        </Button>
    </div>
  );
}
