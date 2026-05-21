# CONVENTIONS.md

Estándares de estructura y nomenclatura para esta plantilla React + TypeScript.

## Carpetas y archivos

- Carpetas: `kebab-case`.
- Componentes React: `PascalCase.tsx`.
- Páginas: `PascalCasePage.tsx`.
- Hooks: `useSomething.ts`.
- Servicios: `feature.service.ts`.
- Tipos: `feature.types.ts`.
- Stores: carpeta `store/` y archivos `feature.store.ts`.
- Formularios: carpeta `forms/`.
- Tablas: carpeta `tables/` para columnas tipadas y helpers.
- Utilidades: `feature.utils.ts`.
- Constantes: `feature.constants.ts`.
- Configuración: `feature.config.ts`.

## Reglas de arquitectura

- `app/` solo contiene bootstrap, providers, configuración y router.
- `modules/` concentra funcionalidades por dominio.
- `shared/` guarda piezas reutilizables entre dominios.
- Se usa un único estándar para estado local: `store/`, nunca `stores/`.
- Cada carpeta debe contener al menos un archivo útil o eliminarse.

## Componentes

- El nombre del archivo debe coincidir con el componente exportado.
- Las props deben estar tipadas con `interface` o `type`.
- Los componentes base reutilizables viven en `src/shared/components/ui`.
- Los estilos reutilizables se construyen con Tailwind CSS y utilidades propias.

## Hooks

- Siempre inician con `use`.
- Deben tipar parámetros y retorno cuando el contrato no sea trivial.
- Los hooks de datos deben declarar query keys locales con `as const`.

## Servicios

- Un servicio representa llamadas a API de un módulo.
- Cada función debe tener verbo y retorno tipado.
- No deben manejar estado global ni lógica de navegación.

## Stores

- Exportar el hook como `useFeatureStore`.
- Definir una interfaz de estado, por ejemplo `UsersStoreState`.
- Declarar estado inicial tipado antes de crear el store.

## Tipos

- Preferir `interface` para objetos.
- Usar `type` para uniones o alias.
- No usar prefijo `I`.

## Imports

Usar aliases en vez de rutas relativas largas:

```ts
import { env } from '@app/config/env.config'
import { useUsers } from '@modules/users/hooks/useUsers'
import { Button } from '@shared/components/ui/Button'
```
