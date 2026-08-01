'use client';

import React, { useEffect } from 'react';

interface IncrementButtonProps {
    minusOnClick: () => void;
    plusOnClick: () => void;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    value: number;
    type: string;
    min?: number;
    placeholder?: string;
    step?: string;
}

const IncrementButton = ({
    minusOnClick,
    plusOnClick,
    onChange,
    value,
    ...props
}: IncrementButtonProps) => {
    return <div className="flex items-center space-x-1">
        <button
            type="button"
            onClick={minusOnClick}
            className="no-print w-6 h-6 flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white font-black text-sm transition-colors cursor-pointer select-none"
            title="Decrease Quantity"
        >
            -
        </button>
        <input
            {...props}
            value={value}
            onChange={onChange}
            className="w-12 px-1 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-center focus:outline-none"
        />
        <button
            type="button"
            onClick={plusOnClick}
            className="no-print w-6 h-6 flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white font-black text-sm transition-colors cursor-pointer select-none"
            title="Increase Quantity"
        >
            +
        </button>
    </div>
}

export default IncrementButton;