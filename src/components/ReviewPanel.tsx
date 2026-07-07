/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useBundleStore } from '../store/bundleStore';
import { Product, Variant } from '../types/product';
import { Shield, Truck } from 'lucide-react';
import satisfactionBadge from '../../assets/badge/SatisfactionBadge.png';
import QuantityStepper from './QuantityStepper';
import ProductVisual from './ProductVisual';

interface ReviewItem {
  key: string;
  product: Product;
  variant: Variant | null;
  quantity: number;
}

interface ReviewPanelProps {
  products: Product[];
}

export default function ReviewPanel({ products }: ReviewPanelProps) {
  const selectedItems = useBundleStore((state) => state.selectedItems);
  const setQuantity = useBundleStore((state) => state.setQuantity);
  const saveToLocalStorage = useBundleStore((state) => state.saveToLocalStorage);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Parse selected items into full structured review data
  const reviewItems: ReviewItem[] = [];

  // Track if sensors are selected to automatically include the Hub
  let hasSensors = false;

  Object.entries(selectedItems).forEach(([key, quantity]) => {
    if (quantity <= 0) return;

    // Split key into productId and variantId
    const [productId, variantId] = key.split('_');
    const product = products.find((p) => p.id === productId);

    if (product) {
      if (product.category === 'sensor' && product.id !== 'wyze-sense-hub') {
        hasSensors = true;
      }

      const variant = variantId
        ? product.variants?.find((v) => v.id === variantId) || null
        : null;

      // Avoid double-adding the hub if it is already present in selectedItems
      if (productId === 'wyze-sense-hub') {
        // We will handle the Hub explicitly below to ensure it's styled correctly
        return;
      }

      reviewItems.push({
        key,
        product,
        variant,
        quantity,
      });
    }
  });

  // Handle Wyze Sense Hub (Required) dynamically if sensors are present
  const hubProduct = products.find((p) => p.id === 'wyze-sense-hub');
  const hubQty = selectedItems['wyze-sense-hub'] || (hasSensors ? 1 : 0);

  if (hubQty > 0 && hubProduct) {
    reviewItems.push({
      key: 'wyze-sense-hub',
      product: hubProduct,
      variant: null,
      quantity: hubQty,
    });
  }

  // Handle Fast Shipping as a complimentary item if anything is selected
  const shippingItem = {
    name: 'Fast Shipping',
    basePrice: 5.99,
    salePrice: 0,
    isFree: true,
    image: '🚚',
    category: 'plan' as const,
  };

  // Group items by category for rendering
  const cameras = reviewItems.filter((item) => item.product.category === 'camera');
  const sensors = reviewItems.filter((item) => item.product.category === 'sensor');
  const protection = reviewItems.filter((item) => item.product.category === 'protection');
  const plans = reviewItems.filter((item) => item.product.category === 'plan');

  // Math totals calculations
  let baseTotal = 0;
  let actualTotal = 0;

  reviewItems.forEach((item) => {
    const isHubFree = item.product.id === 'wyze-sense-hub'; // Hub is free when sensors are added

    // Base Price calculation
    baseTotal += item.quantity * item.product.basePrice;

    // Sale Price calculation
    if (isHubFree) {
      actualTotal += 0; // FREE
    } else {
      actualTotal += item.quantity * (item.product.salePrice ?? item.product.basePrice);
    }
  });

  // Add Fast Shipping if there is at least one active choice in the cart
  const eligibleForShipping = reviewItems.length > 0;
  if (eligibleForShipping) {
    baseTotal += shippingItem.basePrice;
    actualTotal += shippingItem.salePrice; // $0 / FREE
  }

  const savings = baseTotal - actualTotal;

  const handleSaveSystem = () => {
    saveToLocalStorage();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleCheckout = () => {
    alert(
      `Proceeding to checkout with secure bundle!\nTotal: $${actualTotal.toFixed(
        2
      )}\nYou saved: $${savings.toFixed(2)}!`
    );
  };

  if (reviewItems.length === 0) {
    return (
      <div
        id="review-panel-container"
        className="bg-[#EDF4FF] rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-3 border border-slate-200/20"
      >
        <Shield className="w-10 h-10 text-[#4E2FD2] opacity-60 animate-pulse" />
        <h3 className="font-sans font-bold text-slate-900 text-lg">Your security system is empty</h3>
        <p className="text-slate-500 text-xs max-w-md">
          Select high-definition cameras, smart sensors, accessories, and professional monitoring plans above to customize your premium security system.
        </p>
      </div>
    );
  }

  const renderBlocks: { key: string; element: React.ReactNode }[] = [];

  if (cameras.length > 0) {
    renderBlocks.push({
      key: 'cameras',
      element: (
        <div id="category-cameras" className="space-y-2">
          <span
            className="text-slate-400 block review-section-label"
          >
            Cameras
          </span>
          <div className="flex flex-col gap-2">
            {cameras.map((item) => (
              <ReviewRow key={item.key} item={item} setQuantity={setQuantity} />
            ))}
          </div>
        </div>
      ),
    });
  }

  if (sensors.length > 0) {
    renderBlocks.push({
      key: 'sensors',
      element: (
        <div id="category-sensors" className="space-y-2">
          <span
            className="text-slate-400 block review-section-label"
          >
            Sensors
          </span>
          <div className="flex flex-col gap-2">
            {sensors.map((item) => (
              <ReviewRow key={item.key} item={item} setQuantity={setQuantity} />
            ))}
          </div>
        </div>
      ),
    });
  }

  if (protection.length > 0) {
    renderBlocks.push({
      key: 'accessories',
      element: (
        <div id="category-accessories" className="space-y-2">
          <span
            className="text-slate-400 block review-section-label"
          >
            Accessories
          </span>
          <div className="flex flex-col gap-2">
            {protection.map((item) => (
              <ReviewRow key={item.key} item={item} setQuantity={setQuantity} />
            ))}
          </div>
        </div>
      ),
    });
  }

  if (plans.length > 0) {
    renderBlocks.push({
      key: 'plans',
      element: (
        <div id="category-plans" className="space-y-2">
          <span
            className="text-slate-400 block review-section-label"
          >
            Plan
          </span>
          <div className="flex flex-col gap-2">
            {plans.map((item) => (
              <ReviewRow key={item.key} item={item} setQuantity={setQuantity} />
            ))}
          </div>
        </div>
      ),
    });
  }

  if (eligibleForShipping) {
    renderBlocks.push({
      key: 'shipping',
      element: (
        <div id="category-shipping">
          <div className="flex items-center justify-between py-2.5 gap-3 sm:gap-4">
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <div className="review-image-box bg-white border border-slate-100 shadow-2xs flex items-center justify-center shrink-0 overflow-hidden">
                <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-[#00A389]" />
              </div>
              <div className="min-w-0 flex-1">
                <h5
                  className="text-slate-800 review-product-name font-medium"
                >
                  Fast Shipping
                </h5>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:gap-5 shrink-0">
              {/* Spacer matching quantity stepper space for alignment */}
              <div className="w-[76px] sm:w-[84px]" />
              <div className="text-right min-w-[70px] flex flex-col justify-center">
                <div className="flex flex-col items-end leading-none">
                  <span className="review-price-strikethrough mb-0.5">
                    $5.99
                  </span>
                  <span className="review-price-actual">
                    FREE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    });
  }

  return (
    <div
      id="review-panel-container"
      className="bg-[#EDF4FF] rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12 w-full justify-between border border-slate-200/20"
    >
      {/* Left Column: Your security system list */}
      <div className="flex-1 lg:max-w-[54%] space-y-4">
        <div>
          <h3
            id="review-panel-title"
            className="text-slate-900 review-panel-title"
          >
            Your security system
          </h3>
          <p
            className="text-slate-500 mt-1.5 review-panel-desc"
          >
            Review your personalized protection system designed to keep what matters most safe.
          </p>
        </div>

        <div className="my-3 review-panel-divider" />

        <div id="review-items-list" className="flex flex-col gap-3">
          {renderBlocks.map((block, idx) => (
            <React.Fragment key={block.key}>
              {idx > 0 && <div className="pt-3 review-panel-divider" />}
              {block.element}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Right Column: Calculations & Actions */}
      <div className="w-full lg:w-[42%] flex flex-col gap-8 pt-6 lg:pt-0">
        {/* Wyze Guarantee Block */}
        <div className="flex items-start gap-5">
          {/* Wyze style custom wavy/scalloped badge */}
          <img
            src={satisfactionBadge}
            alt="100% Wyze satisfaction guarantee"
            className="w-20 h-20 shrink-0 select-none object-contain"
          />

          <div className="flex-1 pt-1">
            <h5 className="font-sans font-bold text-slate-950 text-[18px] leading-tight tracking-tight">
              30-day hassle-free returns
            </h5>
            <p className="text-[14px] text-slate-500 leading-normal mt-1.5 font-normal">
              If you're not totally in love with the product, we will refund you 100%.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Price & Monthly badge */}
          <div className="flex flex-col md:flex-row md:justify-between items-end gap-1 pt-2">
            <span
              className="bg-[#4E2FD2] text-white px-3 py-1.5 rounded-[4px] leading-none select-none review-monthly-badge"
            >
              as low as ${(actualTotal / 12).toFixed(2)}/mo
            </span>
            <div className="flex items-baseline gap-2.5 mt-0.5">
              {savings > 0 && (
                <span
                  className="text-slate-400 line-through text-[20px] leading-none review-savings-amount"
                >
                  ${baseTotal.toFixed(2)}
                </span>
              )}
              <span
                className="text-[28px] text-[#4E2FD2] tracking-tight leading-none review-total-amount"
              >
                ${actualTotal.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Congrats savings text */}
          {savings > 0 && (
            <div
              className="text-center text-[#00A389] text-[14px] py-1 review-congrats-text"
            >
              Congrats! You're saving ${savings.toFixed(2)} on your security bundle!
            </div>
          )}

          {/* Checkout Button */}
          <button
            id="checkout-button"
            type="button"
            onClick={handleCheckout}
            className="w-full h-12 bg-[#4E2FD2] hover:bg-[#3D22B5] active:scale-[0.99] text-white rounded-[10px] text-[18px] transition-all flex items-center justify-center cursor-pointer shadow-xs review-checkout-button"
          >
            Checkout
          </button>

          {/* Action Links (Centered Save Link matching image) */}
          <div className="text-center pt-1">
            <button
              id="save-system-link"
              type="button"
              onClick={handleSaveSystem}
              className="text-[14px] text-slate-500 hover:text-slate-700 italic underline cursor-pointer transition-colors review-save-link"
            >
              {saveSuccess ? 'Saved successfully!' : 'Save my system for later'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Helper Row Component inside Review Panel to prevent list item bloating */
interface ReviewRowProps {
  item: ReviewItem;
  setQuantity: (productId: string, variantId: string | null, quantity: number) => void;
  key?: React.Key;
}

function ReviewRow({ item, setQuantity }: ReviewRowProps) {
  const { product, variant, quantity, key } = item;
  const isHubFree = product.id === 'wyze-sense-hub';

  // Extract variant id for quantity stepper change
  const currentVariantId = variant ? variant.id : null;

  return (
    <div className="flex items-center justify-between py-2.5 gap-3 sm:gap-4">
      {/* Left side: Icon + Name */}
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <div className="review-image-box bg-white border border-slate-100 shadow-2xs flex items-center justify-center shrink-0 overflow-hidden">
          {product.category === 'camera' ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-[30px] h-[30px] sm:w-11 sm:h-11 object-contain"
            />
          ) : (
            <ProductVisual
              id={product.id}
              variantId={currentVariantId || undefined}
              isMini={true}
              className="w-[30px] h-[30px] sm:w-11 sm:h-11 object-contain"
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h5
            className={`review-product-name truncate font-medium ${product.id === 'cam-unlimited' ? 'text-[#4E2FD2]' : 'text-slate-800'
              }`}
          >
            {product.name}
            {variant && (
              <span className="text-slate-400 font-normal ml-1.5 text-xs">
                ({variant.name})
              </span>
            )}
          </h5>
        </div>
      </div>

      {/* Stepper + Price right side */}
      <div className="flex items-center gap-3 sm:gap-5 shrink-0">
        {/* Stepper */}
        {product.category !== 'plan' && (
          <div className="flex items-center">
            {isHubFree ? (
              <span className="text-[10px] font-sans font-bold text-slate-400 bg-white/60 border border-slate-200/50 px-2 py-0.5 rounded select-none">
                Required
              </span>
            ) : (
              <QuantityStepper
                id={`review-row-stepper-${key}`}
                quantity={quantity}
                onIncrement={() => setQuantity(product.id, currentVariantId, quantity + 1)}
                onDecrement={() => setQuantity(product.id, currentVariantId, quantity - 1)}
                variant="review"
              />
            )}
          </div>
        )}

        {/* Price column */}
        <div className="text-right min-w-[70px] flex flex-col justify-center">
          {isHubFree ? (
            <div className="flex flex-col items-end leading-none">
              <span className="review-price-strikethrough mb-0.5">
                ${(quantity * product.basePrice).toFixed(2)}
              </span>
              <span className="review-price-actual">
                FREE
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-end leading-none">
              {(product.salePrice ?? product.basePrice) !== product.basePrice ? (
                <>
                  <span className="review-price-strikethrough mb-0.5">
                    ${(quantity * product.basePrice).toFixed(2)}
                  </span>
                  <span className="review-price-actual">
                    {product.billingPeriod ? (
                      `$${(quantity * (product.salePrice ?? product.basePrice)).toFixed(2)}/${product.billingPeriod}`
                    ) : (
                      `$${(quantity * (product.salePrice ?? product.basePrice)).toFixed(2)}`
                    )}
                  </span>
                </>
              ) : (
                <span className="review-price-actual">
                  {product.billingPeriod ? (
                    `$${(quantity * product.basePrice).toFixed(2)}/${product.billingPeriod}`
                  ) : (
                    `$${(quantity * product.basePrice).toFixed(2)}`
                  )}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
