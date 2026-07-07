/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, Star, Heart } from 'lucide-react';
import { Product } from '../types/product';

interface LearnMoreModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  id?: string;
}

export default function LearnMoreModal({
  product,
  isOpen,
  onClose,
  id = 'learn-more-modal',
}: LearnMoreModalProps) {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id={id}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Overlay backdrop */}
          <motion.div
            id={`${id}-backdrop`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs cursor-pointer"
          />

          {/* Modal box */}
          <motion.div
            id={`${id}-content`}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-2">
                <img src={product.image} alt="" aria-hidden="true" className="w-7 h-7 object-contain" />
                <h3 className="font-display font-semibold text-lg text-slate-800">
                  {product.name}
                </h3>
              </div>
              <button
                id={`${id}-close-button`}
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100 active:scale-95 transition-all shadow-2xs"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Scroll Area */}
            <div className="p-6 overflow-y-auto space-y-6 text-slate-600 leading-relaxed text-sm">
              <div>
                <h4 className="font-display font-semibold text-slate-800 mb-2">
                  Overview
                </h4>
                <p className="text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100/80">
                  {product.learnMoreContent || product.description}
                </p>
              </div>

              {/* Specs & Highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 border border-slate-100 rounded-xl flex items-start gap-2.5">
                  <Shield className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-slate-800 text-xs">Warranty</h5>
                    <p className="text-xs text-slate-500">1-Year Limited Warranty</p>
                  </div>
                </div>
                <div className="p-3 border border-slate-100 rounded-xl flex items-start gap-2.5">
                  <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-slate-800 text-xs">Rating</h5>
                    <p className="text-xs text-slate-500">4.8 / 5.0 (Customer Favorite)</p>
                  </div>
                </div>
              </div>

              {/* Price block */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-5 mt-4">
                <div>
                  <span className="text-xs text-slate-400 block font-medium uppercase tracking-wider">
                    Price
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-mono font-bold text-slate-900">
                      ${product.salePrice || product.basePrice}
                    </span>
                    {product.salePrice && (
                      <span className="text-sm font-mono text-slate-400 line-through">
                        ${product.basePrice}
                      </span>
                    )}
                    {product.billingPeriod && (
                      <span className="text-xs text-slate-500 font-medium">
                        /{product.billingPeriod}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    id={`${id}-share-btn`}
                    onClick={() => alert('Thanks for sharing!')}
                    className="h-11 px-4 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 active:scale-95 transition-all text-xs font-semibold flex items-center gap-2"
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>Wishlist</span>
                  </button>
                  <button
                    id={`${id}-confirm-btn`}
                    onClick={onClose}
                    className="h-11 px-5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-xl text-xs font-semibold shadow-xs transition-all"
                  >
                    Back to Customizer
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
