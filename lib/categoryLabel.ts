import type { CategoryDoc } from "./db/types";

export function categoryLabel(categories: CategoryDoc[], categoryId: string): string {
  if (categoryId === "full") return "Full";
  return categories.find((c) => c.id === categoryId)?.label ?? categoryId;
}
