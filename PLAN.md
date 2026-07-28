# ☕ Cafés Porteños — Plan del proyecto

> **Qué es:** **Cafés Porteños**, un directorio de cafés de Capital Federal con reseñas. La gente entra, busca y filtra
> cafés, ve la ficha de cada uno y, si está logueada, deja una reseña con puntaje.
>
> **Para qué:** tu primer proyecto full-stack de punta a punta, hecho por vos. El objetivo
> doble: **tener la experiencia** de crearlo entero (lo que en contrarelato hizo emateu) y
> poder **defenderlo en una entrevista** capa por capa.
>
> 📌 Regla de oro acordada: no avanzamos a la capa siguiente sin que puedas explicar la actual.

---

## 🗺️ Las 5 fases (el mapa grande)

| Fase | Qué lográs | Estado |
|------|-----------|--------|
| 0 | Elegir la idea | ✅ 2026-07-24 |
| 1 | **App funcionando en local** (Next + Postgres + tu API) | 👉 estás acá |
| 2 | Corre en **Docker** igual en cualquier máquina | ⬜ |
| 3 | **Online**: deploy + CI/CD + tu dominio + Cloudflare | ⬜ |
| 4 | **Producción de verdad**: logs, backups, seguridad | ⬜ |

---

## 🧱 Stack (y el porqué, para la entrevista)

| Capa | Elección | Por qué |
|------|----------|---------|
| Frontend + API | **Next.js (App Router) + TypeScript** | Un solo framework para UI y API routes; SSR/SSG para SEO del directorio; es TU stack laboral. |
| Estilos | **Tailwind CSS** | Rápido, estándar de industria, ya lo venís practicando. |
| Base de datos | **PostgreSQL** en **Neon** (gratis) | Postgres real desde el día 1 sin instalar nada (connection string, como en producción). En Fase 2 lo corrés local con Docker y comparás. |
| ORM | **Prisma** | Modelado declarativo + migraciones + tipos TS gratis. Es el del curso. |
| Auth | **Auth.js (NextAuth v5)** | Estándar en Next; sesiones seguras sin inventar tu propio JWT (eso se estudia, no se reinventa). |
| Deploy (F3) | Vercel primero → VPS después | Victoria rápida primero; la experiencia contrarelato (VPS + Caddy + Docker) en Fase 3-4. |

> Convención: **código en inglés** (nombres de variables, tablas, componentes — como en un
> laburo real), UI y docs en español.

## 🗃️ Modelo de datos (el corazón del proyecto)

```prisma
model Cafe {
  id        String   @id @default(cuid())
  name      String
  slug      String   @unique      // /cafes/cafe-tortoni
  address   String
  neighborhood String            // barrio: Palermo, Recoleta, San Telmo, ...
  priceLevel   Int               // 1-3 ($, $$, $$$)
  imageUrl  String?
  reviews   Review[]
}

model Review {
  id        String   @id @default(cuid())
  rating    Int                  // 1-5
  text      String
  cafe      Cafe     @relation(...)
  author    User     @relation(...)
  createdAt DateTime @default(now())
  @@unique([cafeId, authorId])   // una reseña por usuario por café
}

model User { ... }               // lo trae Auth.js (User, Account, Session)
```

**La historia de entrevista:** relaciones 1-N (`Cafe→Review`, `User→Review`), constraint de
unicidad compuesta, rating promedio calculado con agregación — datos relacionales de verdad.

## 🔄 Cómo funciona por dentro (el viaje de un click)

**Las páginas del MVP:** home con listado + buscador/filtros · ficha de cada café
(`/cafes/[slug]`) con sus reseñas · login · form de reseña dentro de la ficha.

**Flujo 1 — alguien mira la home (lectura):**
el navegador pide `/` → **Next.js** (corriendo en un servidor Node) le pide los cafés a
**Prisma** → Prisma lo traduce a SQL y consulta **Postgres** → Next arma el HTML con React
y lo devuelve ya renderizado (SSR: bueno para SEO) → el navegador lo muestra y React
"hidrata" la interactividad del buscador.

**Flujo 2 — alguien deja una reseña (escritura):**
el form de la ficha → llega a una **server action** de Next → **Auth.js** mira la cookie de
sesión (¿está logueado?) → se valida (rating 1-5, no reseñó ya este café) → **Prisma**
inserta la `Review` → la página se revalida → aparece la reseña y el promedio recalculado.

> 🎤 La meta de entrevista: poder contar este viaje de memoria. Cada etapa del MVP te hace
> construir un tramo de él.

## 🎯 MVP — Fase 1 en 5 etapas chicas

Cada etapa termina con **algo que se ve funcionando**. Una etapa por sesión está perfecto.

- [ ] **Etapa 1 — Esqueleto + listado.** `create-next-app`, git init, y la home listando
      cafés desde un array fijo en TS. *Se ve la app con datos.* ✨
- [ ] **Etapa 2 — Ficha + búsqueda.** Ruta dinámica `/cafes/[slug]` + buscador por nombre
      y filtro por barrio/precio (client-side por ahora).
- [ ] **Etapa 3 — Base de datos real.** Neon + Prisma: schema, primera migración, seed con
      6-8 cafés reales de CABA (los que conozcas vos). El listado ahora lee de Postgres.
      *Upgrade opcional del seed:* importar de fuentes abiertas — Bares Notables (datos
      abiertos GCBA) u OpenStreetMap/Overpass — con un mini script ETL. ⚠️ Google Places
      no permite guardar su data en tu base (ToS); las reseñas siempre son de TU comunidad.
- [ ] **Etapa 4 — Auth + reseñas.** Login con Auth.js, form de reseña (server action),
      regla "solo logueado", una reseña por usuario por café.
- [ ] **Etapa 5 — Pulido pro.** Rating promedio + ordenar por puntaje, estados vacíos,
      responsive, metadata SEO por café. *MVP completo → pasamos a Fase 2 (Docker).*

**Afuera del MVP** (se anota, no se hace ahora): mapa, fotos subidas por usuarios, panel
admin, favoritos. Primero se termina, después se agranda.

## 🤝 Cómo trabajamos (lo acordado)

1. Yo doy **el molde y el porqué** → vos escribís y ejecutás. Nada de código que no entiendas.
2. **Una etapa por vez**, con tu OK antes de la siguiente.
3. Te trabás → pistas y causa, no la solución masticada.
4. Al cerrar cada etapa: `git commit`, y me contás en una frase qué hace lo que construiste
   (la "defensa de entrevista" se entrena desde el día 1).

## 📦 Asunciones que tomé (decime si alguna no va)

- Cafés **reales de CABA** cargados por vos en el seed (más lindo para mostrar que datos fake).
  Idea para el futuro: distinguir los **cafés notables** porteños con una etiqueta propia. 🏛️
- Login con **Google** como proveedor (simple para empezar; email/password se puede sumar).
- El repo va a **GitHub público** desde el arranque (es tu portfolio trabajando).

---

👉 **Próximo paso:** dame el OK (o los ajustes) y arrancamos la **Etapa 1** en la misma sesión.
