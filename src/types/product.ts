/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductCategory = "camera" | "plan" | "sensor" | "protection";

export interface Variant {
  id: string;
  name: string;
  colorCode?: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  learnMoreContent?: string;
  basePrice: number;
  salePrice?: number;
  isFree?: boolean;
  discountBadge?: string;
  hasVariants: boolean;
  variants?: Variant[];
  category: ProductCategory;
  isRequired?: boolean;
  billingPeriod?: "mo" | "one-time";
}
