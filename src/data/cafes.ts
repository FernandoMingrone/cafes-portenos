export type Cafe = {
  id: string;
  name: string;
  slug: string; // para la URL: /cafes/cafe-tortoni (se usa en Etapa 2)
  address: string;
  neighborhood: string;
  priceLevel: 1 | 2 | 3; // $, $$, $$$
};

// Curaduría inicial: 6 notables históricos + 3 de especialidad.
// Este dataset es TUYO: editá, sacá y sumá los que quieras.
export const cafes: Cafe[] = [
  {
    id: "1",
    name: "Café Tortoni",
    slug: "cafe-tortoni",
    address: "Av. de Mayo 825",
    neighborhood: "Monserrat",
    priceLevel: 2,
  },
  {
    id: "2",
    name: "Las Violetas",
    slug: "las-violetas",
    address: "Av. Rivadavia 3899",
    neighborhood: "Almagro",
    priceLevel: 2,
  },
  {
    id: "3",
    name: "London City",
    slug: "london-city",
    address: "Av. de Mayo 599",
    neighborhood: "Monserrat",
    priceLevel: 2,
  },
  {
    id: "4",
    name: "El Gato Negro",
    slug: "el-gato-negro",
    address: "Av. Corrientes 1669",
    neighborhood: "San Nicolás",
    priceLevel: 2,
  },
  {
    id: "5",
    name: "La Biela",
    slug: "la-biela",
    address: "Av. Quintana 600",
    neighborhood: "Recoleta",
    priceLevel: 3,
  },
  {
    id: "6",
    name: "Café de los Angelitos",
    slug: "cafe-de-los-angelitos",
    address: "Av. Rivadavia 2100",
    neighborhood: "Balvanera",
    priceLevel: 2,
  },
  {
    id: "7",
    name: "Lattente",
    slug: "lattente",
    address: "Thames 1891",
    neighborhood: "Palermo",
    priceLevel: 2,
  },
  {
    id: "8",
    name: "LAB Tostadores de Café",
    slug: "lab-tostadores",
    address: "Humboldt 1542",
    neighborhood: "Palermo",
    priceLevel: 2,
  },
  {
    id: "9",
    name: "Coffee Town",
    slug: "coffee-town",
    address: "Bolívar 976, Mercado de San Telmo",
    neighborhood: "San Telmo",
    priceLevel: 1,
  },
];

export async function getCafes(): Promise<Cafe[]> {
  return cafes;
}
