import React from 'react';

export default function BuilderSkeleton() {
    return (
        <div className="flex flex-col gap-8" aria-hidden="true">
            <section className="w-full space-y-4">
                {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="rounded-2xl border border-slate-200 bg-white p-4 animate-pulse">
                        <div className="h-4 w-24 bg-slate-200 rounded mb-3" />
                        <div className="h-6 w-64 bg-slate-200 rounded mb-4" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((card) => (
                                <div key={card} className="h-64 rounded-xl bg-slate-100 border border-slate-200" />
                            ))}
                        </div>
                    </div>
                ))}
            </section>

            <section className="w-full rounded-2xl border border-slate-200 bg-[#EDF4FF] p-6 animate-pulse">
                <div className="h-7 w-56 bg-slate-200 rounded mb-3" />
                <div className="h-4 w-72 bg-slate-200 rounded mb-5" />
                <div className="space-y-3">
                    {[1, 2, 3].map((row) => (
                        <div key={row} className="h-12 bg-white/80 rounded border border-slate-200" />
                    ))}
                </div>
            </section>
        </div>
    );
}
