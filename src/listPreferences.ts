import { categories, type Category } from "./catalog";

export const listColors = {
  naranja: { label: "Naranja", accent: "#E99B61", surface: "#2C211B", border: "#50392B" },
  violeta: { label: "Violeta", accent: "#BC93E4", surface: "#2D2137", border: "#593C6C" },
  verde: { label: "Verde", accent: "#93C278", surface: "#242B20", border: "#3D5032" },
  azul: { label: "Azul", accent: "#78ABDD", surface: "#202B38", border: "#344C66" },
  rosa: { label: "Rojo", accent: "#DF7776", surface: "#342020", border: "#653634" },
  amarillo: { label: "Amarillo", accent: "#D7B451", surface: "#30281A", border: "#61502C" },
} as const;

export type ListColor = keyof typeof listColors;
export const colorChoices = Object.keys(listColors) as ListColor[];

export function nextListColor(lists: { color?: ListColor }[]): ListColor {
  return colorChoices.find((value) => !lists.some((list) => (list.color ?? "naranja") === value)) ?? "naranja";
}

export function aisleOrder(saved: readonly Category[] = []): Category[] {
  const available = categories.map((category) => category.id);
  return [...new Set([...saved.filter((value) => available.includes(value)), ...available])];
}
