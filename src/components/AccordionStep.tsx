/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useBundleStore } from '../store/bundleStore';
import { Step } from '../types/bundle';
import { Product } from '../types/product';
import ProductCard from './ProductCard';

interface AccordionStepProps {
  step: Step;
  products: Product[];
  totalSteps: number;
  nextStepTitle?: string;
  id?: string;
  key?: React.Key;
}

export default function AccordionStep({ step, products, totalSteps, nextStepTitle, id }: AccordionStepProps) {
  const activeStep = useBundleStore((state) => state.activeStep);
  const setActiveStep = useBundleStore((state) => state.setActiveStep);
  const selectedItems = useBundleStore((state) => state.selectedItems);

  const isOpen = activeStep === step.id;

  const stepProducts = React.useMemo(() => {
    return products.filter((p) => p.category === step.category);
  }, [products, step.category]);

  const selectedCount = React.useMemo(() => {
    let count = 0;
    stepProducts.forEach((p) => {
      if (p.hasVariants && p.variants) {
        p.variants.forEach((v) => {
          const key = `${p.id}_${v.id}`;
          count += selectedItems[key] || 0;
        });
      } else {
        count += selectedItems[p.id] || 0;
      }
    });
    return count;
  }, [selectedItems, stepProducts]);
  const hasSelections = selectedCount > 0;

  const handleHeaderClick = () => {
    setActiveStep(step.id);
  };

  const handleNextStep = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (step.id < totalSteps) {
      setActiveStep(step.id + 1);
      setTimeout(() => {
        const nextEl = document.getElementById(`accordion-step-${step.id + 1}`);
        if (nextEl) {
          nextEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  };

  const finalId = id || `accordion-step-${step.id}`;

  return (
    <div
      id={finalId}
      className={`transition-all duration-200 ${isOpen
        ? 'border border-slate-200 bg-[#EDF4FF] rounded-2xl overflow-hidden mb-4 shadow-xs ring-4 ring-indigo-100/20'
        : 'mb-5'
        }`}
    >
      {!isOpen ? (
        // Collapsed step - perfectly matches the provided image
        <div className="select-none text-left">
          {/* Step label on top */}
          <div className="pb-2">
            <span
              id={`${finalId}-step-label`}
              className="text-slate-500 font-sans tracking-wider step-label-collapsed"
            >
              Step {step.id} of {totalSteps}
            </span>
          </div>

          {/* Top solid line */}
          <div className="w-full h-[1px] bg-slate-300" />

          {/* Step header button */}
          <button
            id={`${finalId}-header`}
            type="button"
            onClick={handleHeaderClick}
            className="w-full flex items-center justify-between py-4 cursor-pointer focus:outline-none text-left"
            aria-expanded="false"
            aria-controls={`${finalId}-content-panel`}
          >
            <div className="flex items-center gap-3">
              <img src={step.icon} alt="" aria-hidden="true" className="w-7 h-7 object-contain" />
              <h3
                className="text-slate-900 accordion-title-collapsed"
              >
                {step.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {hasSelections && (
                <span
                  id={`${finalId}-count-badge`}
                  className="text-xs font-semibold px-2.5 py-0.5 rounded-full border bg-indigo-50 border-indigo-100 text-[#4E2FD2]"
                >
                  {selectedCount} selected
                </span>
              )}
              <ChevronDown className="w-5 h-5 text-[#4E2FD2] stroke-[2.5]" />
            </div>
          </button>

          {/* Bottom solid line */}
          <div className="w-full h-[1px] bg-slate-300" />
        </div>
      ) : (
        // Expanded step header
        <button
          id={`${finalId}-header`}
          type="button"
          onClick={handleHeaderClick}
          className="w-full text-left flex items-center justify-between p-3 bg-transparent border-b-[0.5px] border-[#1F1F1F] cursor-pointer focus:outline-none transition-colors"
          aria-expanded="true"
          aria-controls={`${finalId}-content-panel`}
        >
          <div className="flex items-center gap-2">
            <span
              id={`${finalId}-step-label`}
              className="step-label-expanded"
            >
              STEP {step.id} OF {totalSteps}
            </span>
          </div>

          <ChevronDown className="w-4 h-4 text-slate-700 rotate-180 transition-transform duration-300" />
        </button>
      )}

      {/* Expandable Content Area with #EDF4FF background */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${finalId}-content-panel`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.3, bounce: 0.05 }}
            className="overflow-hidden"
          >
            {/* Main content container with the #EDF4FF background color */}
            <div className="p-3 md:p-4 bg-transparent border-t border-slate-200/30">
              {/* Header inside the blue background area */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl   flex items-center justify-center text-slate-700 ">
                    <img src={step.icon} alt="" aria-hidden="true" className="w-5 h-5 object-contain" />
                  </div>
                  <h2
                    className="text-slate-900 tracking-tight accordion-title-expanded"
                  >
                    {step.title}
                  </h2>
                </div>

                <div className="text-indigo-600 font-semibold text-xs md:text-sm flex items-center gap-1.5">
                  <span>{selectedCount} selected</span>
                  <span className="text-[10px]">▲</span>
                </div>
              </div>

              {/* Responsive Flex Wrap Container */}
              <div
                id={`${finalId}-products-grid`}
                className="flex flex-col sm:flex-row justify-center flex-wrap gap-4"
              >
                {stepProducts.map((product) => {
                  return (
                    <div
                      key={product.id}
                      className="w-full sm:w-[224.6px] h-auto sm:h-[331.1px]"
                    >
                      <ProductCard
                        product={product}
                        id={`${finalId}-card-${product.id}`}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Next Step CTA */}
              {step.id < totalSteps && (
                <div className="mt-6 pt-5 border-t border-slate-200/50 flex justify-center">
                  <button
                    id={`${finalId}-next-btn`}
                    type="button"
                    onClick={handleNextStep}
                    className="px-8 py-2.5 hover:bg-slate-50/50 border font-semibold transition-all shadow-xs cursor-pointer active:scale-98 flex items-center justify-center gap-2 accordion-next-button"
                  >
                    <span>Next: {nextStepTitle || `Step ${step.id + 1}`}</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
