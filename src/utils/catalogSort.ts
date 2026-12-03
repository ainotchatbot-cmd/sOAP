export type CatalogSortMode =
  | 'curated'
  | 'bestselling'
  | 'price-asc'
  | 'price-desc'
  | 'scent-desc'
  | 'gold-tone'
  | 'name-asc';

export interface SortableDescriptor {
  id: string;
  name: string;
  price: number;
  soldCount?: number;
  scentIntensity?: number;
  goldToneRank?: number;
}

export function sortCatalogItems<T>(
  items: readonly T[],
  sortMode: CatalogSortMode,
  describe: (item: T) => SortableDescriptor,
): T[] {
  if (sortMode === 'curated') {
    return [...items];
  }

  return [...items].sort((a, b) => {
    const da = describe(a);
    const db = describe(b);

    switch (sortMode) {
      case 'bestselling':
        return (db.soldCount ?? 0) - (da.soldCount ?? 0);
      case 'price-asc':
        return da.price - db.price;
      case 'price-desc':
        return db.price - da.price;
      case 'scent-desc':
        return (db.scentIntensity ?? 0) - (da.scentIntensity ?? 0);
      case 'gold-tone':
        return (da.goldToneRank ?? 0) - (db.goldToneRank ?? 0);
      case 'name-asc':
        return da.name.localeCompare(db.name, undefined, { sensitivity: 'base' });
      default:
        return 0;
    }
  });
}
