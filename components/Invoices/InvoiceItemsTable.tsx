'use client';

import React from 'react';
import { Product, InvoiceItem } from '@/lib/types';
import IncrementButton from '@/components/Common/IncrementButton';
import { Plus, Trash2, Layers, Percent } from 'lucide-react';

interface InvoiceItemsTableProps {
  items: InvoiceItem[];
  products: Product[];
  enableGst?: boolean;
  setEnableGst?: (enable: boolean) => void;
  onAddItem: () => void;
  onRemoveItem: (index: number) => void;
  onUpdateItem: (index: number, key: keyof InvoiceItem, value: unknown) => void;
}

export default function InvoiceItemsTable({
  items,
  products,
  enableGst = true,
  setEnableGst,
  onAddItem,
  onRemoveItem,
  onUpdateItem,
}: InvoiceItemsTableProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-bold text-xs uppercase tracking-wider">
          <Layers className="w-4 h-4 text-indigo-500 print:hidden" />
          <span>Frame Print & Size Items</span>
        </div>

        {/* Common GST Toggle Button before Add Frame Item button */}
        <div className="flex items-center space-x-2.5">
          {setEnableGst && (
            <button
              type="button"
              onClick={() => setEnableGst(!enableGst)}
              className={`keep-print-btn flex items-center space-x-1.5 px-3 py-1.5 rounded-xl font-extrabold text-xs transition-all border ${
                enableGst
                  ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
              }`}
            >
              <Percent className="w-3.5 h-3.5" />
              <span>{enableGst ? 'GST Tax: ADDED' : 'GST Tax: REMOVED'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onAddItem}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors shadow-sm print:hidden"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Frame Item</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet View: Stacked Key-Value Pair Cards (Up to lg breakpoint) */}
      <div className="block lg:hidden print:hidden space-y-3">
        {items.map((item, index) => {
          const isGstActive = item.apply_gst !== false;
          const selectedProd = products.find((p) => p.id === Number(item.product_id));
          const itemGstRate = selectedProd ? selectedProd.gst : 18;
          const actualGstAmt = isGstActive && enableGst ? (item.gst || 0) : 0;

          return (
            <div
              key={item.tempId || index}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-3 text-xs"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="font-extrabold text-slate-700 dark:text-slate-300">
                  Item #{index + 1}
                </span>
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onRemoveItem(index)}
                    className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors"
                    title="Remove Item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Key-Value Pair: Frame Size / Variant */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-500 dark:text-slate-400 min-w-[120px]">
                  Frame Size / Variant
                </span>
                <div className="flex-1">
                  <select
                    value={item.product_id}
                    onChange={(e) => onUpdateItem(index, 'product_id', Number(e.target.value))}
                    className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.product_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Key-Value Pair: Frame Type */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-500 dark:text-slate-400 min-w-[120px]">
                  Frame Type
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => onUpdateItem(index, 'category', 'Normal')}
                    className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      item.category === 'Normal'
                        ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    <img src="/normal_frame.png" alt="Normal Frame" className="w-4 h-4 object-cover rounded-md flex-shrink-0" />
                    <span>Normal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateItem(index, 'category', 'Glass')}
                    className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      item.category === 'Glass'
                        ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    <img src="/glass_frame.png" alt="Glass Frame" className="w-4 h-4 object-cover rounded-md flex-shrink-0" />
                    <span>Glass</span>
                  </button>
                </div>
              </div>

              {/* Key-Value Pair: GST Tax */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-500 dark:text-slate-400 min-w-[120px]">
                  GST Tax
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateItem(index, 'apply_gst', !isGstActive)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all border ${
                    isGstActive && enableGst
                      ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 opacity-70'
                  }`}
                >
                  {isGstActive && enableGst ? 'GST ADDED' : 'GST REMOVED'}
                </button>
              </div>

              {/* Key-Value Pair: Qty */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-500 dark:text-slate-400 min-w-[120px]">
                  Qty
                </span>
                <IncrementButton
                  value={item.quantity}
                  type="number"
                  min={1}
                  onChange={(e) => onUpdateItem(index, 'quantity', Math.max(1, parseInt(e.target.value) || 1))}
                  minusOnClick={() => onUpdateItem(index, 'quantity', Math.max(1, item.quantity - 1))}
                  plusOnClick={() => onUpdateItem(index, 'quantity', item.quantity + 1)}
                />
              </div>

              {/* Key-Value Pair: Unit Price */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-500 dark:text-slate-400 min-w-[120px]">
                  Unit Price
                </span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  ₹{item.price.toFixed(2)}
                </span>
              </div>

              {/* Key-Value Pair: Line Total */}
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200 dark:border-slate-800">
                <span className="font-extrabold text-slate-900 dark:text-white min-w-[120px]">
                  Line Total
                </span>
                <div className="text-right">
                  <div className="font-extrabold text-indigo-600 dark:text-indigo-400 text-sm">
                    ₹{item.total.toFixed(2)}
                  </div>
                  {isGstActive && enableGst ? (
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      {itemGstRate}% GST (+₹{actualGstAmt.toFixed(2)})
                    </div>
                  ) : (
                    <div className="text-[10px] text-slate-400 font-medium">
                      0% GST (₹0.00)
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop & Print Table View */}
      <div className="hidden lg:block print:block overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold uppercase">
              <th className="py-2.5 px-2">Frame Size / Variant</th>
              <th className="py-2.5 px-2">Frame Type</th>
              <th className="py-2.5 px-2 text-center">GST Tax</th>
              <th className="py-2.5 px-2 text-center">Qty</th>
              <th className="py-2.5 px-2 text-right">Unit Price</th>
              <th className="py-2.5 px-2 text-right">Line Total</th>
              <th className="py-2.5 px-2 text-center print:hidden">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {items.map((item, index) => {
              const isGstActive = item.apply_gst !== false;
              const selectedProd = products.find((p) => p.id === Number(item.product_id));
              const itemGstRate = selectedProd ? selectedProd.gst : 18;
              const actualGstAmt = isGstActive && enableGst ? (item.gst || 0) : 0;

              return (
                <tr key={item.tempId || index} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  {/* Product Dropdown (Screen) / Clean Text (Print) */}
                  <td className="py-2.5 px-2">
                    <select
                      value={item.product_id}
                      onChange={(e) => onUpdateItem(index, 'product_id', Number(e.target.value))}
                      className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 print:hidden"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.product_name}
                        </option>
                      ))}
                    </select>
                    <span className="hidden print:block font-bold text-xs text-slate-900">
                      {selectedProd ? selectedProd.product_name : item.product_name || 'N/A'}
                    </span>
                  </td>

                  {/* Frame Type Image Category Selectors (Screen) & Image Print View */}
                  <td className="py-2.5 px-2">
                    <div className="flex items-center space-x-1.5 flex-nowrap print:hidden">
                      <button
                        type="button"
                        onClick={() => onUpdateItem(index, 'category', 'Normal')}
                        className={`flex items-center space-x-1 px-2 py-1 rounded-xl text-xs font-bold transition-all border whitespace-nowrap cursor-pointer ${
                          item.category === 'Normal'
                            ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                        }`}
                        title="Normal Frame"
                      >
                        <img src="/normal_frame.png" alt="Normal Frame" className="w-4 h-4 object-cover rounded-md flex-shrink-0" />
                        <span>Normal</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateItem(index, 'category', 'Glass')}
                        className={`flex items-center space-x-1 px-2 py-1 rounded-xl text-xs font-bold transition-all border whitespace-nowrap cursor-pointer ${
                          item.category === 'Glass'
                            ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                        }`}
                        title="Glass Frame"
                      >
                        <img src="/glass_frame.png" alt="Glass Frame" className="w-4 h-4 object-cover rounded-md flex-shrink-0" />
                        <span>Glass</span>
                      </button>
                    </div>
                    {/* Frame Type Print View with Image Thumbnail */}
                    <div className="hidden print:flex items-center space-x-1.5">
                      <img
                        src={item.category === 'Glass' ? '/glass_frame.png' : '/normal_frame.png'}
                        alt={item.category === 'Glass' ? 'Glass Frame' : 'Normal Frame'}
                        className="w-5 h-5 object-cover rounded-md"
                      />
                      <span className="font-bold text-xs text-slate-900">
                        {item.category === 'Glass' ? 'Glass' : 'Normal'}
                      </span>
                    </div>
                  </td>

                  {/* Per-row GST ON / OFF Toggle Button (kept visible in print preview) */}
                  <td className="py-2.5 px-2 text-center">
                    <button
                      type="button"
                      onClick={() => onUpdateItem(index, 'apply_gst', !isGstActive)}
                      className={`keep-print-btn px-2.5 py-1 rounded-lg text-[11px] font-black transition-all border whitespace-nowrap ${
                        isGstActive && enableGst
                          ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 opacity-70'
                      }`}
                      title={isGstActive ? 'GST enabled for this item' : 'GST disabled for this item'}
                    >
                      {isGstActive && enableGst ? 'GST ADDED' : 'GST REMOVED'}
                    </button>
                  </td>

                  {/* Qty Counter (Screen) / Clean Number (Print) */}
                  <td className="py-2.5 px-2 text-center">
                    <div className="print:hidden">
                      <IncrementButton
                        value={item.quantity}
                        type="number"
                        min={1}
                        onChange={(e) => onUpdateItem(index, 'quantity', Math.max(1, parseInt(e.target.value) || 1))}
                        minusOnClick={() => onUpdateItem(index, 'quantity', Math.max(1, item.quantity - 1))}
                        plusOnClick={() => onUpdateItem(index, 'quantity', item.quantity + 1)}
                      />
                    </div>
                    <span className="hidden print:block font-extrabold text-xs text-slate-900">
                      {item.quantity}
                    </span>
                  </td>

                  <td className="py-2.5 px-2 text-right font-semibold text-slate-700 dark:text-slate-300">
                    ₹{item.price.toFixed(2)}
                  </td>

                  {/* Line Total with GST Amount underneath */}
                  <td className="py-2.5 px-2 text-right">
                    <div className="font-extrabold text-slate-900 dark:text-white">
                      ₹{item.total.toFixed(2)}
                    </div>
                    {isGstActive && enableGst ? (
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                        {itemGstRate}% GST (+₹{actualGstAmt.toFixed(2)})
                      </div>
                    ) : (
                      <div className="text-[10px] text-slate-400 font-medium">
                        0% GST (₹0.00)
                      </div>
                    )}
                  </td>

                  <td className="py-2.5 px-2 text-center print:hidden">
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onRemoveItem(index)}
                        className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors print:hidden"
                        title="Remove Item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
