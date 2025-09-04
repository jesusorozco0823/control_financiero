
# Manual Técnico - FinTrack Lite

## 1. Visión General del Proyecto

Esta aplicación es un gestor de finanzas personales construido con Next.js y el App Router. Está diseñado para ser modular, escalable y fácil de mantener.

**Stack Tecnológico:**
- **Framework:** Next.js 15 (con App Router y Server Actions)
- **UI:** React, ShadCN UI, Tailwind CSS, Lucide Icons
- **Peticiones API:** Axios
- **Funcionalidad IA:** Google Genkit
- **Validación de Formularios:** React Hook Form & Zod
- **Gráficos:** Recharts

---

## 2. Integración con la API REST

Toda la lógica de datos de la aplicación (excepto la autenticación, que tiene su propio servicio) se gestiona a través de una arquitectura de servicios que consume una API REST externa.

### 2.1. Cliente API Centralizado

- **Archivo Clave:** `src/lib/api-client.ts`
- **Función:** Este archivo es el **único** punto de configuración para la comunicación con tu API. Contiene una instancia de `axios` preconfigurada.
- **¿Cómo modificar?**
    - **Para cambiar a tu API de producción:** Modifica la constante `baseURL`. Actualmente está apuntando a `https://jsonplaceholder.typicode.com`.
    ```typescript
    const axiosInstance = axios.create({
      baseURL: 'https://api.tu-backend.com/v1', // <-- Cambia esto
    });
    ```
    - **Manejo de Errores:** Incluye un interceptor que gestiona errores de API de forma centralizada. Si la API devuelve un `401 Unauthorized`, automáticamente cerrará la sesión del usuario.

### 2.2. Servicios por Módulo

- **Ubicación:** `src/services/`
- **Función:** Cada archivo en esta carpeta corresponde a un recurso de la API (ej: `transaction-service.ts`, `user-service.ts`). Definen los endpoints específicos y utilizan el `apiClient` para realizar las peticiones.
- **¿Cómo modificar o añadir un nuevo servicio?**
    1.  Crea un nuevo archivo, por ejemplo `src/services/product-service.ts`.
    2.  Define un objeto con los endpoints para ese recurso:
        ```typescript
        const productEndpoints = {
          getProducts: '/products',
          getProductById: (id) => `/products/${id}`,
        };
        ```
    3.  Crea las funciones que tu aplicación necesitará, utilizando el `apiClient`:
        ```typescript
        import { apiClient } from '@/lib/api-client';
        
        export const productService = {
          getProducts: (): Promise<Product[]> => {
            return apiClient.get(productEndpoints.getProducts);
          },
        };
        ```
    4.  Usa estas funciones en tus componentes de React para obtener los datos.

---

## 3. Sistema de Autenticación

La autenticación se gestiona mediante un sistema de tokens (como JWT) que debe ser proporcionado por tu API.

- **Archivo Clave:** `src/services/auth-service.ts`
- **Flujo de Login:**
    1.  El usuario introduce sus credenciales en `src/components/auth/login-form.tsx`.
    2.  Se llama a la función `authService.login(email, password)`.
    3.  Esta función envía una petición `POST` al endpoint `/auth/login` de tu API.
    4.  La API valida las credenciales y devuelve un **token de acceso** y los **datos del usuario**.
    5.  El `authService` guarda el token y una marca de tiempo de expiración en el `localStorage` del navegador.
- **Sesiones y Seguridad:**
    - **Expiración de Token:** El token se configura para expirar después de un tiempo definido (actualmente 1 hora, modificable en `SESSION_DURATION_MS` dentro de `auth-service.ts`).
    - **Protección de Rutas:** El componente `src/app/(main)/layout.tsx` comprueba en cada carga si el token es válido. Si no lo es, o ha expirado, redirige al usuario a la página de login.
    - **Peticiones Autenticadas:** El `apiClient` adjunta automáticamente el token a la cabecera `Authorization: Bearer <token>` en todas las peticiones a la API.

---

## 4. Funcionalidad de IA (Genkit)

La aplicación utiliza Google Genkit para funcionalidades de inteligencia artificial, como la sugerencia de presupuestos.

- **Ubicación:** `src/ai/flows/`
- **Estructura de un Flujo:**
    1.  **Archivo de Flujo (ej. `suggest-savings-goals.ts`):** Contiene la lógica del flujo de Genkit.
    2.  **Esquemas de Zod:** Se usan `zod` para definir estrictamente las estructuras de datos de entrada (`InputSchema`) y salida (`OutputSchema`).
    3.  **Prompt:** Se define un `ai.definePrompt` que contiene las instrucciones para el modelo de lenguaje, usando plantillas Handlebars (`{{{variable}}}`) para insertar los datos de entrada.
    4.  **Flow:** El `ai.defineFlow` envuelve el prompt y puede añadir lógica adicional si es necesario.
- **¿Cómo llamar un flujo desde la UI?**
    - Se crea una Server Action en la página (ej. en `src/app/(main)/budget-tool/page.tsx`) que importa y llama a la función principal del flujo. Esto mantiene el código del cliente limpio y seguro.

---

## 5. UI, Componentes y Theming

- **Biblioteca de Componentes:** La interfaz está construida con **ShadCN UI**. Los componentes base se encuentran en `src/components/ui/`.
- **Componentes de la Aplicación:** Los componentes específicos (como diálogos, tablas, etc.) están organizados por funcionalidad en `src/components/`.
- **Theming y Estilos:**
    - **Archivo Principal:** `src/app/globals.css`.
    - **¿Cómo cambiar los colores?** Modifica las variables CSS con formato HSL en la sección `:root`. Esto cambiará el tema para toda la aplicación (modo claro). Haz lo mismo en `.dark` para el modo oscuro.
      ```css
      :root {
        --background: 180 54% 92%;
        --primary: 181 39% 47%;
        --accent: 181 42% 38%;
        /* ...etc. */
      }
      ```
    - **Fuentes:** Las fuentes (`PT Sans` y `Poppins`) se configuran en `src/app/layout.tsx` y se aplican mediante clases de Tailwind en `tailwind.config.ts`.

---

## 6. Añadir una Nueva Página Protegida

Para añadir una nueva página a la sección principal de la aplicación (ej. "/nueva-pagina"), sigue estos pasos:

1.  **Crea la Carpeta y Archivo:** Crea una nueva carpeta en `src/app/(main)/nueva-pagina/` y dentro de ella un archivo `page.tsx`.
2.  **Añade el Enlace al Menú:** Abre `src/app/(main)/layout.tsx` y añade un nuevo objeto al array `navItems`.
    ```typescript
    const navItems = [
      { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
      // ...otros items
      { href: '/nueva-pagina', label: 'Nueva Página', icon: NewIcon }, // <-- Añade esto
    ];
    ```
    Asegúrate de importar el icono (`NewIcon`) desde `lucide-react`.
3.  **Consume Datos (si es necesario):**
    - Si la página necesita datos, primero crea o actualiza el servicio correspondiente en `src/services/`.
    - En tu componente `page.tsx`, usa `useState` y `useEffect` para llamar al servicio y gestionar el estado de carga y los datos.
    ```typescript
    "use client";
    import { useState, useEffect } from 'react';
    import { tuServicio } from '@/services/tu-servicio';

    export default function NuevaPagina() {
      const [data, setData] = useState(null);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        const fetchData = async () => {
          try {
            const result = await tuServicio.getTusDatos();
            setData(result);
          } catch (error) {
            console.error(error);
          } finally {
            setLoading(false);
          }
        };
        fetchData();
      }, []);

      if (loading) return <div>Cargando...</div>;

      // Renderiza tu página con los datos...
    }
    ```
---

## 7. Ejecución en Local

Para ejecutar esta aplicación en tu máquina local, sigue los siguientes pasos.

### 7.1. Prerrequisitos

Asegúrate de tener instalado lo siguiente en tu sistema:
- **Node.js:** Versión 18.x o superior.
- **npm** o **yarn:** Gestor de paquetes de Node.js.

### 7.2. Configuración del Entorno

1.  **Clona el Repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd <NOMBRE_DEL_DIRECTORIO>
    ```

2.  **Instala las Dependencias:**
    Abre una terminal en la raíz del proyecto y ejecuta el siguiente comando para instalar todas las dependencias necesarias:
    ```bash
    npm install
    ```
    O si usas `yarn`:
    ```bash
    yarn install
    ```

3.  **Configura la API:**
    Esta aplicación necesita conectarse a una API REST. Antes de ejecutarla, asegúrate de que tu backend esté corriendo. Luego, abre el archivo `src/lib/api-client.ts` y actualiza la `baseURL` con la dirección de tu API local.
    ```typescript
    const axiosInstance = axios.create({
      baseURL: 'http://localhost:3001/api', // <-- Actualiza a la URL de tu API local
    });
    ```
    Por defecto, está configurada para usar `https://jsonplaceholder.typicode.com`, lo que te permite ejecutar el frontend sin un backend propio para propósitos de demostración.

### 7.3. Ejecutar la Aplicación

Una vez que las dependencias estén instaladas y la configuración esté lista, inicia el servidor de desarrollo de Next.js con el siguiente comando:
```bash
npm run dev
```
O con `yarn`:
```bash
yarn dev
```
La aplicación debería estar disponible en **http://localhost:9002**.

Este manual debería proporcionarte una base sólida para realizar cualquier modificación que necesites. ¡Feliz desarrollo!
