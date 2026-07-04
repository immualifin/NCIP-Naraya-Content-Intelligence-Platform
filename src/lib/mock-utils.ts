export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortField?: string;
  sortDirection?: "asc" | "desc";
}

export function paginate<T>(
  data: T[],
  params: PaginationParams
): { items: T[]; total: number; page: number; pageSize: number; totalPages: number } {
  const page = params.page || 1;
  const pageSize = params.pageSize || 10;
  const total = data.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  let items = [...data];

  if (params.sortField) {
    items.sort((a, b) => {
      const aVal = (a as Record<string, unknown>)[params.sortField!];
      const bVal = (b as Record<string, unknown>)[params.sortField!];
      const dir = params.sortDirection === "desc" ? -1 : 1;
      if (typeof aVal === "string" && typeof bVal === "string") {
        return aVal.localeCompare(bVal) * dir;
      }
      if (typeof aVal === "number" && typeof bVal === "number") {
        return (aVal - bVal) * dir;
      }
      return 0;
    });
  }

  return {
    items: items.slice(start, end),
    total,
    page,
    pageSize,
    totalPages,
  };
}

export async function delay(ms: number = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function filterBySearch<T>(
  data: T[],
  searchFields: (keyof T)[],
  search?: string
): T[] {
  if (!search) return data;
  const lower = search.toLowerCase();
  return data.filter((item) =>
    searchFields.some((field) => {
      const value = item[field];
      return typeof value === "string" && value.toLowerCase().includes(lower);
    })
  );
}
