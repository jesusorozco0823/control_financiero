
"use client";

import { useState, useEffect } from 'react';
import { postService, type Post } from '@/services/post-service';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { ExternalLink, ServerCrash } from 'lucide-react';

export default function ApiDemoPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedPosts = await postService.getPosts();
        // Solo mostramos los primeros 10 para no saturar la UI
        setPosts(fetchedPosts.slice(0, 10));
        toast({
            title: "Éxito",
            description: "Posts cargados desde la API externa."
        })
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Error desconocido al cargar los posts.";
        setError(errorMessage);
        toast({
            variant: "destructive",
            title: "Error de API",
            description: errorMessage,
        })
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [toast]);

  if (error) {
    return (
        <Card className="text-center py-12 flex flex-col items-center border-destructive">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <ServerCrash className="h-8 w-8" />
            </div>
            <CardHeader>
                <CardTitle className="font-headline">Error al Conectar con la API</CardTitle>
                <CardDescription className="text-destructive">{error}</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">
                    No se pudieron cargar los datos. Por favor, revisa la consola para más detalles.
                </p>
            </CardContent>
        </Card>
    )
  }
  

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold tracking-tight">Demo de API Externa</h1>
        <p className="text-muted-foreground">
          Estos datos se están obteniendo en tiempo real desde la API de prueba JSONPlaceholder.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <ExternalLink className="h-5 w-5"/>
            Últimos Posts
          </CardTitle>
          <CardDescription>
            Mostrando los primeros 10 resultados de /posts.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {loading ? (
                <div className="space-y-2">
                    {[...Array(10)].map((_, i) => <Skeleton key={i} className="h-8 w-full" />)}
                </div>
            ) : (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">ID</TableHead>
                            <TableHead>Título</TableHead>
                            <TableHead>Contenido</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {posts.map(post => (
                            <TableRow key={post.id}>
                                <TableCell className="font-medium">{post.id}</TableCell>
                                <TableCell>{post.title}</TableCell>
                                <TableCell className="truncate max-w-xs">{post.body}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </CardContent>
      </Card>
    </div>
  );
}

