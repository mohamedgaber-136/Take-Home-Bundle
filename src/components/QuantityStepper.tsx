/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'review';
  id?: string;
}

export default function QuantityStepper({
  quantity,
  onIncrement,
  onDecrement,
  min = 0,
  max = 99,
  size = 'md',
  variant = 'default',
  id,
}: QuantityStepperProps) {
  const isMinusDisabled = quantity <= min;
  const isPlusDisabled = quantity >= max;

  const isReview = variant === 'review';

  return (
    <div
      id={id || 'quantity-stepper'}
      className="inline-flex items-center gap-3 select-none"
    >
      <button
        id={id ? `${id}-decrement` : 'stepper-decrement'}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (!isMinusDisabled) onDecrement();
        }}
        disabled={isMinusDisabled}
        className={`text-slate-800 hover:bg-slate-50 active:scale-95 disabled:opacity-30 disabled:pointer-events-none ${isReview ? 'quantity-stepper-button-review shadow-2xs' : 'quantity-stepper-button-default'
          }`}
        aria-label="Decrement quantity"
      >
        <Minus className={`${isReview ? 'w-3.5 h-3.5' : 'w-3 h-3'} stroke-[2.5]`} />
      </button>

      <span
        id={id ? `${id}-value` : 'stepper-value'}
        className={`min-w-[16px] text-center text-slate-950 font-medium ${isReview ? 'quantity-stepper-value-review' : 'quantity-stepper-value-default'
          }`}
      >
        {quantity}
      </span>

      <button
        id={id ? `${id}-increment` : 'stepper-increment'}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (!isPlusDisabled) onIncrement();
        }}
        disabled={isPlusDisabled}
        className={`text-slate-800 hover:bg-slate-50 active:scale-95 disabled:opacity-30 disabled:pointer-events-none ${isReview ? 'quantity-stepper-button-review shadow-2xs' : 'quantity-stepper-button-default'
          }`}
        aria-label="Increment quantity"
      >
        <Plus className={`${isReview ? 'w-3.5 h-3.5' : 'w-3 h-3'} stroke-[2.5]`} />
      </button>
    </div>
  );
}
