/**
 * TypeScript interfaces matching src/data/products.json.
 * Keeping this structure simple makes it easy to add categories or swap image URLs.
 */

export interface CatalogItem {
  name: string;
  description: string;
  image: string;
}

export interface CatalogCategory {
  category: string;
  categoryImage: string;
  items: CatalogItem[];
}

/**
 * Helper to convert a category name into a URL-friendly slug (e.g. "Toys & Gifts" -> "toys-gifts").
 */
export function slugifyCategory(name: string): string {
  return name
    .toLowerCase()
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
