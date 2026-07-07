import { getSupabaseClient } from "../lib/supabase";
import { Product, ProductCategory, Variant } from "../types/product";

type ProductRow = {
  id: string;
  name: string;
  description: string;
  image?: string | null;
  image_url?: string | null;
  learn_more_content?: string | null;
  learnMoreContent?: string | null;
  base_price?: number | string | null;
  basePrice?: number | string | null;
  sale_price?: number | string | null;
  salePrice?: number | string | null;
  is_free?: boolean | null;
  isFree?: boolean | null;
  discount_badge?: string | null;
  discountBadge?: string | null;
  has_variants?: boolean | null;
  hasVariants?: boolean | null;
  variants?: Variant[] | null;
  category: ProductCategory;
  is_required?: boolean | null;
  isRequired?: boolean | null;
  billing_period?: "mo" | "one-time" | null;
  billingPeriod?: "mo" | "one-time" | null;
};

type VariantRow = {
  product_id?: string | null;
  productId?: string | null;
  id: string;
  name: string;
  color_code?: string | null;
  colorCode?: string | null;
  image?: string | null;
  image_url?: string | null;
  imageUrl?: string | null;
};

const PRODUCTS_TABLE =
  import.meta.env.VITE_SUPABASE_PRODUCTS_TABLE || "products";
const VARIANTS_TABLE =
  import.meta.env.VITE_SUPABASE_VARIANTS_TABLE || "product_variants";

const normalizeCategory = (value: string): ProductCategory => {
  const normalized = value.toLowerCase();
  if (normalized === "camera" || normalized === "cameras") return "camera";
  if (normalized === "plan" || normalized === "plans") return "plan";
  if (normalized === "sensor" || normalized === "sensors") return "sensor";
  if (
    normalized === "protection" ||
    normalized === "accessory" ||
    normalized === "accessories"
  )
    return "protection";
  throw new Error(`Unsupported product category: ${value}`);
};

const normalizeBillingPeriod = (
  value: string | null | undefined,
): "mo" | "one-time" | undefined => {
  if (!value) return undefined;
  const normalized = value.toLowerCase();
  if (normalized === "mo" || normalized === "month" || normalized === "monthly")
    return "mo";
  if (
    normalized === "one-time" ||
    normalized === "onetime" ||
    normalized === "once"
  )
    return "one-time";
  return undefined;
};

const toNumber = (
  value: number | string | null | undefined,
): number | undefined => {
  if (value === null || value === undefined || value === "") {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const toVariant = (row: VariantRow): Variant => ({
  id: String(row.id),
  name: row.name,
  colorCode: row.color_code ?? row.colorCode ?? undefined,
  image: row.image ?? row.image_url ?? row.imageUrl ?? undefined,
});

const mapProductRow = (
  row: ProductRow,
  variantsByProductId: Record<string, Variant[]>,
): Product => {
  const basePrice = toNumber(row.base_price ?? row.basePrice);
  if (basePrice === undefined) {
    throw new Error(`Product ${row.id} is missing a valid base price.`);
  }

  const mappedVariants =
    variantsByProductId[row.id] || row.variants || undefined;

  return {
    id: String(row.id),
    name: row.name,
    description: row.description,
    image: row.image ?? row.image_url ?? "",
    learnMoreContent:
      row.learn_more_content ?? row.learnMoreContent ?? undefined,
    basePrice,
    salePrice: toNumber(row.sale_price ?? row.salePrice),
    isFree: row.is_free ?? row.isFree ?? undefined,
    discountBadge: row.discount_badge ?? row.discountBadge ?? undefined,
    hasVariants:
      row.has_variants ?? row.hasVariants ?? Boolean(mappedVariants?.length),
    variants: mappedVariants,
    category: normalizeCategory(row.category),
    isRequired: row.is_required ?? row.isRequired ?? undefined,
    billingPeriod: normalizeBillingPeriod(
      row.billing_period ?? row.billingPeriod,
    ),
  };
};

const fetchVariants = async (): Promise<Record<string, Variant[]>> => {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.from(VARIANTS_TABLE).select("*");

  if (error || !data) {
    return {};
  }

  return (data as VariantRow[]).reduce<Record<string, Variant[]>>(
    (acc, row) => {
      const productId = row.product_id ?? row.productId;
      if (!productId) {
        return acc;
      }
      const key = String(productId);
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(toVariant(row));
      return acc;
    },
    {},
  );
};

export class ProductService {
  static async getProducts(): Promise<Product[]> {
    const supabase = getSupabaseClient();
    const [{ data, error }, variantsByProductId] = await Promise.all([
      supabase.from(PRODUCTS_TABLE).select("*"),
      fetchVariants(),
    ]);

    if (error) {
      throw new Error(`Failed to fetch products: ${error.message}`);
    }

    return ((data || []) as ProductRow[]).map((row) =>
      mapProductRow(row, variantsByProductId),
    );
  }

  static async getProduct(id: string): Promise<Product | null> {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      throw new Error(`Failed to fetch product ${id}: ${error.message}`);
    }

    if (!data) {
      return null;
    }

    const variantsByProductId = await fetchVariants();
    return mapProductRow(data as ProductRow, variantsByProductId);
  }

  static async getProductsByCategory(
    category: ProductCategory,
  ): Promise<Product[]> {
    const products = await ProductService.getProducts();
    return products.filter((product) => product.category === category);
  }

  static async searchProducts(searchTerm: string): Promise<Product[]> {
    const products = await ProductService.getProducts();
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) {
      return products;
    }

    return products.filter((product) => {
      return [product.name, product.description, product.learnMoreContent || ""]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
    });
  }
}
