/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Variant } from '../types/product';
import ProductVisual from './ProductVisual';

interface VariantSelectorProps {
  productId: string;
  productImage?: string;
  variants: Variant[];
  selectedVariantId: string;
  onChange: (variantId: string) => void;
  idPrefix?: string;
}

export default function VariantSelector({
  productId,
  productImage,
  variants,
  selectedVariantId,
  onChange,
  idPrefix = 'variant',
}: VariantSelectorProps) {
  return (
    <div
      id={`${idPrefix}-container`}
      className="flex flex-wrap gap-1 items-center mt-1.5 mb-0"
    >
      {variants.map((variant) => {
        const isSelected = variant.id === selectedVariantId;
        return (
          <button
            key={variant.id}
            id={`${idPrefix}-${variant.id}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange(variant.id);
            }}
            className={`w-[63px] h-[26px] flex items-center gap-1 px-[5px] py-[1px] rounded-[2px] text-[11px] font-sans font-medium border-[0.5px] transition-all duration-150 cursor-pointer select-none active:scale-95 ${isSelected
              ? 'bg-[#E6F6F4]/60 border-[#00A389] text-slate-900 shadow-2xs'
              : 'bg-white border-slate-200/80 text-slate-500 hover:border-slate-300'
              }`}
          >
            {variant.image || productImage ? (
              <img
                src={variant.image || productImage}
                alt={variant.name}
                className="w-[12px] h-[12px] object-contain mr-0.5"
              />
            ) : (
              <ProductVisual
                id={productId}
                variantId={variant.id}
                isMini={true}
                className="mr-0.5"
              />
            )}
            <span className="variant-label-text">{variant.name}</span>
          </button>
        );
      })}
    </div>
  );
}
