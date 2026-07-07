/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { BundleState } from '../types/bundle';

const STORAGE_KEY = 'bundle-builder-system-state';

export const useBundleStore = create<BundleState>((set, get) => ({
  selectedItems: {},
  activeVariants: {},
  activeStep: 1,

  setQuantity: (productId, variantId, quantity) => {
    const key = variantId ? `${productId}_${variantId}` : productId;
    const sanitizedQty = Math.max(0, quantity);

    set((state) => {
      const nextSelected = { ...state.selectedItems };
      if (sanitizedQty === 0) {
        delete nextSelected[key];
      } else {
        nextSelected[key] = sanitizedQty;
      }

      // Business logic: if sensors are added, automatically add the required Wyze Sense Hub (if not present)
      const hasSensors = Object.keys(nextSelected).some(
        (k) =>
          (k.startsWith('wyze-sense-motion-sensor') || k.startsWith('wyze-sense-entry-sensor')) &&
          nextSelected[k] > 0
      );

      if (hasSensors) {
        if (!nextSelected['wyze-sense-hub']) {
          nextSelected['wyze-sense-hub'] = 1;
        }
      } else {
        // If no sensors are left, remove the automatically added hub (unless they explicitly selected it)
        // For simplicity, we can let the hub stay if they want, or remove it if all sensors are 0
        if (nextSelected['wyze-sense-hub'] === 1) {
          delete nextSelected['wyze-sense-hub'];
        }
      }

      return { selectedItems: nextSelected };
    });
    get().saveToLocalStorage();
  },

  incrementQuantity: (productId, variantId) => {
    const key = variantId ? `${productId}_${variantId}` : productId;
    const currentQty = get().selectedItems[key] || 0;
    get().setQuantity(productId, variantId, currentQty + 1);
  },

  decrementQuantity: (productId, variantId) => {
    const key = variantId ? `${productId}_${variantId}` : productId;
    const currentQty = get().selectedItems[key] || 0;
    if (currentQty > 0) {
      get().setQuantity(productId, variantId, currentQty - 1);
    }
  },

  setActiveVariant: (productId, variantId) => {
    set((state) => ({
      activeVariants: {
        ...state.activeVariants,
        [productId]: variantId,
      },
    }));
    get().saveToLocalStorage();
  },

  setActiveStep: (stepId) => {
    set({ activeStep: stepId });
    get().saveToLocalStorage();
  },

  resetSystem: () => {
    set({
      selectedItems: {},
      activeVariants: {},
      activeStep: 1,
    });
    localStorage.removeItem(STORAGE_KEY);
  },

  saveToLocalStorage: () => {
    const { selectedItems, activeVariants, activeStep } = get();
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ selectedItems, activeVariants, activeStep })
      );
    } catch (e) {
      console.error('Error saving system state to localStorage', e);
    }
  },

  loadFromLocalStorage: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        set({
          selectedItems: parsed.selectedItems || {},
          activeVariants: parsed.activeVariants || {},
          activeStep: parsed.activeStep || 1,
        });
      }
    } catch (e) {
      console.error('Error loading system state from localStorage', e);
    }
  },
}));
