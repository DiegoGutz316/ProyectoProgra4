# Frontend Architecture Template

Plantilla académica para la Parte 2 del proyecto de arquitectura frontend con React, TypeScript y Vite. El repositorio está organizado como una base modular por dominios y usa ejemplos tipados; no pretende ser una aplicación de negocio cerrada ni manejar autenticación real en producción.

## Stack

- React 19
- TypeScript
- Vite 8
- React Router
- React Hook Form + Zod
- TanStack Query
- TanStack Table
- Zustand
- Axios
- Tailwind CSS v4

## Enfoque arquitectónico

- `src/app`: bootstrap, configuración y router.
- `src/modules`: módulos de dominio (`auth`, `users`, `reports`).
- `src/shared`: piezas reutilizables entre módulos.
- `store/`: estándar único para estado local de módulo con Zustand.
- `forms/`: formularios tipados por módulo.
- `tables/`: definiciones de columnas y utilidades de tabla por módulo.

## Estructura actual

```text
src/
├── app/
│   ├── config/
│   ├── providers/
│   └── router/
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── images/
├── modules/
│   ├── auth/
│   │   ├── forms/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   ├── reports/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   └── users/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── store/
│       ├── tables/
│       └── types/
├── shared/
│   ├── components/
│   │   └── ui/
│   ├── constants/
│   ├── hooks/
│   ├── layouts/
│   ├── services/
│   ├── types/
│   └── utils/
├── App.tsx
├── index.css
└── main.tsx
```

## Qué demuestra el proyecto

- Routing modular con layouts.
- Formularios tipados con `react-hook-form` y `zod`.
- Hooks de consulta con firmas explícitas.
- Servicios con funciones de llamada a API.
- Store tipado con estado inicial claro.
- Tabla reutilizable y columnas separadas por módulo.
- Componentes UI propios con Tailwind CSS, sin depender de `shadcn/ui`.

## Variables de entorno

Existe un archivo `.env.example` con valores de referencia:

```bash
VITE_API_BASE_URL=https://api.example.com
VITE_APP_NAME=Frontend Architecture Template
VITE_APP_ENV=development
```

## Uso local

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Notas del entregable

- `node_modules/` y `dist/` no forman parte de la entrega y están ignorados en `.gitignore`.
- La autenticación quedó como ejemplo representativo: formulario, tipos, hook y servicio existen, pero sin persistencia real de tokens ni redirecciones forzadas por sesión.
- La carpeta `src/shared/components/ui` se conserva con un componente base `Button.tsx` como ejemplo reutilizable.

## Convenciones

Las reglas de nombres y organización viven en [CONVENTIONS.md](./CONVENTIONS.md).
