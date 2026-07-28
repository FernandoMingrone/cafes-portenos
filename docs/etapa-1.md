# 🛠️ Etapa 1 — Esqueleto + listado

> 📍 **Dónde estás:** el proyecto ya tiene esqueleto (Paso 1 ✅ hecho).
> 🎯 **Qué lográs hoy:** Cafés Porteños corriendo en tu navegador con tus cafés listados — y el repo en GitHub.
> 🧰 **Qué necesitás:** el server corriendo (`npm run dev`) y 6-8 cafés en mente. ☕

---

## ✅ Paso 1 — Crear el esqueleto (HECHO)

`create-next-app` con TypeScript + Tailwind + ESLint + App Router + `src/` + alias `@/*` + Turbopack.
Verificado: `git log` muestra el commit inicial y `PLAN.md` está en la carpeta.

## Paso 2 — Verlo respirar (1 min)

En **tu terminal**:

```bash
npm run dev
```

**✅ Checkpoint:** `http://localhost:3000` muestra la bienvenida de Next. Dejá el server corriendo — se refresca solo con cada cambio que guardes.

## Paso 3 — Tu marca en la pestaña (2 min)

**Editá** `src/app/layout.tsx` → buscá el objeto `metadata` y cambialo por:

```tsx
export const metadata: Metadata = {
  title: "Cafés Porteños",
  description: "Los cafés de Buenos Aires, reseñados por su gente.",
};
```

**Por qué:** esto es SEO desde el minuto 1 — es el título de la pestaña del navegador y lo que Google muestra como resultado de búsqueda.

**✅ Checkpoint:** la pestaña del navegador dice **Cafés Porteños**.

## ✅ Paso 4 — Tus datos (HECHO por Claude, a pedido tuyo)

`src/data/cafes.ts` ya está creado con **9 cafés reales**: 6 notables (Tortoni, Las
Violetas, London City, El Gato Negro, La Biela, Los Angelitos) + 3 de especialidad
(Lattente, LAB, Coffee Town). **Abrilo, leelo y curalo** — direcciones y precios son
editables; el dataset es tuyo. La referencia original del paso queda acá abajo. 👇

**Creá** la carpeta `src/data/` y adentro el archivo `cafes.ts`:

```ts
export type Cafe = {
  id: string;
  name: string;
  slug: string;          // para la URL: /cafes/cafe-tortoni (se usa en Etapa 2)
  address: string;
  neighborhood: string;
  priceLevel: 1 | 2 | 3; // $, $$, $$$  ← union de literales: TS no te deja poner un 4
};

export const cafes: Cafe[] = [
  {
    id: "1",
    name: "Café Tortoni",
    slug: "cafe-tortoni",
    address: "Av. de Mayo 825",
    neighborhood: "Monserrat",
    priceLevel: 2,
  },
  // 🖊️ TU PARTE: sumá 5-7 cafés que conozcas (mezclá especialidad y algún notable)
];

export async function getCafes(): Promise<Cafe[]> {
  return cafes;
}
```

**Los dos porqués importantes:**

- **El shape del type = tu futuro schema de Prisma.** Fijate que NO hay campo `rating`:
  el rating no se guarda, se **calcula** a partir de las reseñas (Etapa 4-5). Decisión de
  modelado defendible en entrevista.
- **¿`getCafes()` async si los datos son un array?** Esa es **la costura**: la home llama
  `await getCafes()` desde hoy. En Etapa 3 esta función pasa a consultar Postgres vía
  Prisma — y la home **no cambia ni una línea**. Programar contra la interfaz, no la
  implementación.

## Paso 5 — La home con tus cafés (15 min)

**Reemplazá TODO** el contenido de `src/app/page.tsx` por esto — con dos huecos que son tuyos:

```tsx
import { getCafes } from "@/data/cafes";

export default async function Home() {
  const cafes = await getCafes();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-4xl font-bold">☕ Cafés Porteños</h1>
      <p className="mt-2 text-gray-500">
        Los cafés de Buenos Aires, reseñados por su gente.
      </p>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* 🖊️ TU PARTE 1: recorré `cafes` con .map, renderizando por cada uno
            esta card (completá los huecos con los datos del café):

        <article key={...} className="rounded-xl border border-gray-300 p-5 transition-shadow hover:shadow-md">
          <h2 className="text-lg font-semibold">{...}</h2>
          <p className="text-sm text-gray-500">{...barrio} · {...dirección}</p>
          <p className="mt-3 text-sm font-medium text-emerald-600">{...precio como $, $$ o $$$}</p>
        </article>
        */}
      </section>
    </main>
  );
}
```

- **🖊️ TU PARTE 1** — el `.map` con su `key` (¿qué campo del café es único y estable?).
- **🖊️ TU PARTE 2** — `priceLevel` (número) mostrado como `$`/`$$`/`$$$`.
  Pista: los strings tienen un método `.repeat(n)`… es una sola línea. 😉

**El porqué grande:** `Home` es **async** — es un **Server Component**: corre en el
servidor, espera los datos y manda el HTML ya armado (el "Flujo 1" del `PLAN.md`, en vivo).
En React "clásico" esto era `useEffect` + spinner; acá el dato viaja EN el HTML. Pregunta
de entrevista segurísima.

**✅ Checkpoint:** al guardar, `localhost:3000` muestra el título y una card por cada café
tuyo, en grilla de 3 columnas. Achicá la ventana: colapsa a 2 y a 1 (eso es el `sm:`/`lg:`
de Tailwind). Si usás modo oscuro y algo se ve ilegible, avisale a Claude.

## Paso 6 — Romper para entender (2 min, opcional pero vale oro)

Metodología del curso: correr → observar → **romper** → arreglar.

1. Ponele a un café `priceLevel: 4` → mirá el error de TS en el editor. Volvelo a 1-3.
2. Borrale el `key` al `.map` → mirá el warning en la consola del navegador (F12). Restauralo.

Ahora **sabés qué protege cada cosa**.

## Paso 7 — Cierre: commit + GitHub (5 min)

```bash
git status
git add PLAN.md docs/
git commit -m "docs(plan): add project plan and stage guide"
git add .
git commit -m "feat(home): add cafe listing with static data"
gh repo create cafes-portenos --public --source=. --push
```

**Por qué dos commits:** commits chicos y temáticos — el plan/lección es documentación, el
listado es una feature. Así se lee un historial profesional. (Si `gh` pide sesión: `gh auth login`.)

**✅ Checkpoint final:** `https://github.com/<tu-usuario>/cafes-portenos` existe, público, con tu código.

---

👉 **Al terminar, mandale a Claude:** (1) "listo Etapa 1" o los errores que hayan aparecido,
y (2) tu **defensa de entrevista**: en 2-3 frases, con tus palabras, cómo viaja un café
desde `cafes.ts` hasta la card en el navegador. Con eso se tilda la Etapa 1 en `PLAN.md`
y arranca la **Etapa 2: ficha de cada café + buscador**. 🚀
