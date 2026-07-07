import React from 'react';

interface DataErrorStateProps {
    message: string;
    onRetry: () => void;
}

export default function DataErrorState({ message, onRetry }: DataErrorStateProps) {
    return (
        <div className="w-full rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
            <h3 className="text-rose-700 font-semibold text-lg">Unable to load products</h3>
            <p className="text-rose-600 text-sm mt-2">{message}</p>
            <button
                type="button"
                onClick={onRetry}
                className="mt-4 px-5 py-2 rounded-lg bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition-colors"
            >
                Try again
            </button>
        </div>
    );
}
