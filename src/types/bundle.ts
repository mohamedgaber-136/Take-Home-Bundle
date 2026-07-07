/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProductCategory } from "./product";

export interface Step {
  id: number;
  title: string;
  description: string;
  category: ProductCategory;
  icon: string;
}

export interface BundleState {
  // Flat key-value store for selected quantities.
  // Format for key:
  // - If product has NO variants: `productId`
  // - If product HAS variants: `productId_variantId`
  // Value is the active quantity selected by the user.
  selectedItems: Record<string, number>;

  // Currently active variant ID selected on each product card.
  // Format: { [productId]: variantId }
  activeVariants: Record<string, string>;

  // Currently expanded accordion step (1 to 4)
  activeStep: number;

  // Actions
  setQuantity: (
    productId: string,
    variantId: string | null,
    quantity: number,
  ) => void;
  incrementQuantity: (productId: string, variantId: string | null) => void;
  decrementQuantity: (productId: string, variantId: string | null) => void;
  setActiveVariant: (productId: string, variantId: string) => void;
  setActiveStep: (stepId: number) => void;
  resetSystem: () => void;
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
}
