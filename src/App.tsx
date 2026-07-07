/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { useBundleStore } from './store/bundleStore';
import { steps } from './data/steps';
import { useProducts } from './hooks/useProducts';
import AccordionStep from './components/AccordionStep';
import ReviewPanel from './components/ReviewPanel';
import BuilderSkeleton from './components/BuilderSkeleton';
import DataErrorState from './components/DataErrorState';

export default function App() {
  const loadFromLocalStorage = useBundleStore((state) => state.loadFromLocalStorage);
  const { data: products = [], isLoading, isError, error, refetch } = useProducts();

  // Restore the user's customized system configuration on page mount
  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  return (
    <div id="bundle-builder-app" className="min-h-screen bg-slate-50/50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900 pb-16">
      {/* Visual background gradient accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-emerald-100/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main App Stage */}
      <main className="max-w-7xl mx-auto px-2 pt-2 sm:px-4 sm:pt-4 md:pt-6">
        {isLoading && <BuilderSkeleton />}

        {isError && (
          <DataErrorState
            message={error?.message || 'We could not fetch products from Supabase. Please try again.'}
            onRetry={() => {
              refetch();
            }}
          />
        )}

        {!isLoading && !isError && (
          <>
            {/* Intro Hero Section */}
            <div className="mb-6 text-center sm:hidden">
              <h2 className="app-hero-title text-slate-900 font-bold">
                Let's get started!
              </h2>
            </div>

            {/* Dynamic Stacked Workspace */}
            <div className="flex flex-col gap-8">
              {/* LEFT SIDE: Accordion Configuration Steps (4-Step Builder) */}
              <section id="builder-steps-column" className="w-full space-y-4">
                {steps.map((step) => (
                  <AccordionStep
                    key={step.id}
                    step={step}
                    products={products}
                    totalSteps={steps.length}
                    nextStepTitle={steps[step.id]?.title}
                    id={`accordion-step-${step.id}`}
                  />
                ))}
              </section>

              {/* RIGHT SIDE: Live review summary panel */}
              <section id="review-panel-column" className="w-full">
                <ReviewPanel products={products} />
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
