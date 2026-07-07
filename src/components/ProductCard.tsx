/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useBundleStore } from '../store/bundleStore';
import { Product } from '../types/product';
import QuantityStepper from './QuantityStepper';
import VariantSelector from './VariantSelector';
import ProductVisual from './ProductVisual';
import LearnMoreModal from './LearnMoreModal';

interface ProductCardProps {
  product: Product;
  id?: string;
  key?: React.Key;
}

export default function ProductCard({ product, id }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Store selections
  const activeVariantId = useBundleStore((state) => {
    const stored = state.activeVariants[product.id];
    if (!stored && product.hasVariants && product.variants?.length) {
      return product.variants[0].id;
    }
    return stored || '';
  });

  const selectedItems = useBundleStore((state) => state.selectedItems);
  const incrementQuantity = useBundleStore((state) => state.incrementQuantity);
  const decrementQuantity = useBundleStore((state) => state.decrementQuantity);
  const setActiveVariant = useBundleStore((state) => state.setActiveVariant);

  // Derive the active variant if none was set yet
  const currentVariantId = product.hasVariants
    ? activeVariantId || product.variants?.[0]?.id || ''
    : null;

  // Key in state
  const activeKey = product.hasVariants
    ? `${product.id}_${currentVariantId}`
    : product.id;

  const quantity = selectedItems[activeKey] || 0;
  const isSelected = quantity > 0;

  // If we have variants, we should initialize the active variant in the store
  React.useEffect(() => {
    if (product.hasVariants && !activeVariantId && product.variants?.length) {
      setActiveVariant(product.id, product.variants[0].id);
    }
  }, [product.id, product.hasVariants, activeVariantId, product.variants, setActiveVariant]);

  const handleVariantChange = (variantId: string) => {
    setActiveVariant(product.id, variantId);
  };

  const finalId = id || `product-card-${product.id}`;

  return (
    <>
      {/* Desktop Card (hidden on mobile) */}
      <div
        id={finalId}
        className={`hidden sm:flex group relative flex-col justify-between bg-white transition-all duration-200 select-none product-card-desktop ${isSelected ? 'product-card-desktop-selected' : 'product-card-desktop-unselected'
          }`}
      >
        {/* Discount Badge */}
        {product.discountBadge && (
          <span
            id={`${finalId}-badge`}
            className="absolute product-card-badge-desktop"
          >
            {product.discountBadge}
          </span>
        )}

        {/* Product Visual Area */}
        <div id={`${finalId}-visual-wrapper`} className="w-full">
          {product.category === 'camera' ? (
            <div className="relative flex items-center justify-center bg-transparent rounded-xl overflow-hidden aspect-video transition-all duration-300 group-hover:scale-102">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-3"
              />
            </div>
          ) : (
            <ProductVisual
              id={product.id}
              variantId={currentVariantId || undefined}
              className="bg-transparent"
            />
          )}
        </div>

        {/* Product Meta */}
        <div className="flex-1 flex flex-col">
          <h4
            id={`${finalId}-title`}
            className="text-slate-900 group-hover:text-indigo-600 transition-colors product-card-title-desktop"
          >
            {product.name}
          </h4>

          <p
            id={`${finalId}-description`}
            className="text-slate-500 mt-1.5 flex-1 product-card-description-desktop"
          >
            {product.description}{' '}
            <button
              id={`${finalId}-learn-more`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="text-indigo-600 hover:text-indigo-800 font-medium underline inline cursor-pointer ml-1 transition-colors"
            >
              Learn More
            </button>
          </p>

          {/* Variant Selector */}
          {product.hasVariants && product.variants && (
            <div id={`${finalId}-variants`} className="mt-3">
              <VariantSelector
                productId={product.id}
                productImage={product.image}
                variants={product.variants}
                selectedVariantId={currentVariantId || ''}
                onChange={handleVariantChange}
                idPrefix={`${finalId}-variant`}
              />
            </div>
          )}
        </div>

        {/* Pricing and Stepper Controls */}
        <div className="mt-auto flex items-center justify-between gap-2 w-full">
          {/* Quantity Stepper (on the left) */}
          <div id={`${finalId}-controls`}>
            <QuantityStepper
              id={`${finalId}-stepper`}
              quantity={quantity}
              onIncrement={() => incrementQuantity(product.id, currentVariantId)}
              onDecrement={() => decrementQuantity(product.id, currentVariantId)}
              size="sm"
            />
          </div>

          {/* Prices (on the right) */}
          <div className="flex items-center gap-1.5 shrink-0">
            {product.isFree ? (
              <>
                <span
                  className="text-rose-500 product-card-price-old-desktop"
                >
                  ${product.basePrice}
                </span>
                <span
                  className="text-emerald-600 font-semibold product-card-price-current-desktop"
                >
                  FREE
                </span>
              </>
            ) : (
              <>
                {product.salePrice && (
                  <span
                    className="text-[#FF5252] product-card-price-old-desktop"
                  >
                    ${product.basePrice}
                  </span>
                )}
                <span
                  className="text-[#4B5563] product-card-price-current-desktop"
                >
                  ${product.salePrice || product.basePrice}
                  {product.billingPeriod && (
                    <span className="text-xs text-slate-500 font-medium">
                      /{product.billingPeriod}
                    </span>
                  )}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Landscape Card (hidden on desktop) */}
      <div
        id={`${finalId}-mobile`}
        className={`flex sm:hidden relative flex-row items-stretch bg-white transition-all duration-200 select-none w-full product-card-mobile ${isSelected ? 'product-card-mobile-selected' : ''
          }`}
      >
        {/* Left Column: Image Area & Discount Badge */}
        <div className="w-[100px] shrink-0 flex flex-col justify-start relative pt-1">
          {/* Discount Badge */}
          {product.discountBadge && (
            <span
              id={`${finalId}-badge-mobile`}
              className="absolute product-card-badge-mobile"
            >
              {product.discountBadge}
            </span>
          )}

          {/* Product Visual */}
          <div className="w-full h-[100px] flex items-center justify-center bg-transparent mt-3">
            {product.category === 'camera' ? (
              <img
                src={product.image}
                alt={product.name}
                className="bg-transparent w-full h-full object-contain p-1"
              />
            ) : (
              <ProductVisual
                id={product.id}
                variantId={currentVariantId || undefined}
                className="bg-transparent w-full h-full object-contain"
              />
            )}
          </div>
        </div>

        {/* Right Column: Title, Description, Variants, Controls & Prices */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            {/* Title */}
            <h4
              id={`${finalId}-title-mobile`}
              className="text-slate-900 group-hover:text-indigo-600 transition-colors product-card-title-mobile"
            >
              {product.name}
            </h4>

            {/* Description & Learn More */}
            <p
              id={`${finalId}-description-mobile`}
              className="text-slate-500 mt-1 product-card-description-mobile"
            >
              {product.description}{' '}
              <button
                id={`${finalId}-learn-more-mobile`}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
                className="text-indigo-600 hover:text-indigo-800 font-semibold underline inline cursor-pointer ml-1 transition-colors text-xs"
              >
                Learn More
              </button>
            </p>

            {/* Variant Selector */}
            {product.hasVariants && product.variants && (
              <div id={`${finalId}-variants-mobile`} className="mt-2.5">
                <VariantSelector
                  productId={product.id}
                  productImage={product.image}
                  variants={product.variants}
                  selectedVariantId={currentVariantId || ''}
                  onChange={handleVariantChange}
                  idPrefix={`${finalId}-variant-mobile`}
                />
              </div>
            )}
          </div>

          {/* Stepper & Pricing Section */}
          <div className="mt-4 flex items-center justify-between gap-2 w-full pt-2 border-t border-slate-100">
            {/* Stepper Controls */}
            <div id={`${finalId}-controls-mobile`}>
              <QuantityStepper
                id={`${finalId}-stepper-mobile`}
                quantity={quantity}
                onIncrement={() => incrementQuantity(product.id, currentVariantId)}
                onDecrement={() => decrementQuantity(product.id, currentVariantId)}
                size="sm"
              />
            </div>

            {/* Price Column */}
            <div className="flex flex-col items-end shrink-0 text-right leading-none">
              {product.isFree ? (
                <>
                  <span
                    className="text-[#FF5252] line-through text-[13px] mb-0.5 product-card-price-old-mobile"
                  >
                    ${product.basePrice}
                  </span>
                  <span
                    className="text-[#4E2FD2] font-semibold text-[20px] product-card-price-current-mobile"
                  >
                    FREE
                  </span>
                </>
              ) : (
                <>
                  {product.salePrice && (
                    <span
                      className="text-[#FF5252] line-through text-[13px] mb-1 product-card-price-old-mobile"
                    >
                      ${product.basePrice}
                    </span>
                  )}
                  <span
                    className="text-slate-700 text-[20px] product-card-price-current-mobile"
                  >
                    ${product.salePrice || product.basePrice}
                    {product.billingPeriod && (
                      <span className="text-[11px] text-slate-500 font-medium">
                        /{product.billingPeriod}
                      </span>
                    )}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product specs modal overlay */}
      <LearnMoreModal
        id={`${finalId}-modal`}
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
