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
        {cafes.map((cafe) => {
          return (
            <article
              key={cafe.id}
              className="rounded-xl border border-gray-300 p-5 transition-shadow hover:shadow-md"
            >
              <h2 className="text-lg font-semibold">{cafe.name}</h2>
              <p className="text-sm text-gray-500">
                {cafe.neighborhood} {cafe.address}
              </p>
              <p className="mt-3 text-sm font-medium text-emerald-600">
                {"$".repeat(cafe.priceLevel)}
              </p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
