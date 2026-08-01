import React from 'react';
import { Invoice, Product } from '@/lib/types';
import { useInvoiceForm } from '@/hooks/useInvoiceForm';
import {
  Plus,
  Trash2,
  Save,
  Printer,
  ArrowLeft,
  Camera,
} from 'lucide-react';
import IncrementButton from '../Common/IncrementButton';

interface InvoiceFormProps {
  invoiceToEdit?: Invoice | null;
  products: Product[];
  onSaveInvoice: (invoiceData: Omit<Invoice, 'id'> & { id?: number }) => void;
  onCancel: () => void;
  logoUrl?: string | null;
  showToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export default function InvoiceForm({
  invoiceToEdit,
  products,
  onSaveInvoice,
  onCancel,
  logoUrl,
  showToast,
}: InvoiceFormProps) {
  const {
    isEditing,
    customerName,
    setCustomerName,
    customerMobile,
    setCustomerMobile,
    customerAddress,
    setCustomerAddress,
    invoiceDate,
    setInvoiceDate,
    gstEnabled,
    setGstEnabled,
    paymentMode,
    setPaymentMode,
    remarks,
    setRemarks,
    items,
    handleItemChange,
    addItemRow,
    removeItemRow,
    summary,
    handleSave,
  } = useInvoiceForm({
    invoiceToEdit,
    products,
    onSaveInvoice,
    showToast,
  });

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">

      {/* Top Controls Bar (hidden during print) */}
      <div className="no-print flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
        <button
          onClick={onCancel}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-indigo-600 dark:border-indigo-500 bg-white dark:bg-slate-900 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Invoices</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all"
          >
            <Printer className="w-4 h-4 text-indigo-500" />
            <span>Print Receipt (PDF)</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Save Invoice</span>
          </button>
        </div>
      </div>

      {/* Main Print Container Card */}
      <div className="invoice-print-container bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">

        {/* Studio Branding & Invoice Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b-2 border-slate-900 dark:border-slate-700 pb-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2.5">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt="Studio Logo"
                  className="w-10 h-10 rounded-xl object-cover border border-indigo-400/30 shadow-sm"
                />
              ) : (
                <div className="no-print w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                  <Camera className="w-4 h-4" />
                </div>
              )}
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">
                KA STUDIO
              </h1>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Owner:</strong> Laskhmanan
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Contact #:</strong> +91 76390 90300 | <strong>Mail:</strong> kastudiosrmm@gmail.com
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Address:</strong> Thittakudi, Rameswaram, Tamilnadu - 623526
            </p>
          </div>

          <div className="sm:text-right space-y-2">
            <h2 className="text-xl font-black text-indigo-600 dark:text-indigo-400 tracking-wider">
              {isEditing ? `INVOICE #INV-${invoiceToEdit?.id}` : 'NEW INVOICE'}
            </h2>
            <div className="flex items-center sm:justify-end space-x-2 text-xs">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Date:</span>
              <input
                type="date"
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
                className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Customer Information Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
              Customer Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter customer full name..."
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
              Customer Mobile Number
            </label>
            <input
              type="text"
              placeholder="Enter 10-digit mobile..."
              value={customerMobile}
              onChange={(e) => setCustomerMobile(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
              Customer Address
            </label>
            <textarea
              rows={2}
              placeholder="Enter delivery / client address details..."
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* GST Billing Toggle Switch */}
        <div className="no-print flex items-center space-x-3 pt-2">
          <button
            type="button"
            role="switch"
            aria-checked={gstEnabled}
            onClick={() => setGstEnabled(!gstEnabled)}
            className={`${gstEnabled ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
              } relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
          >
            <span
              aria-hidden="true"
              className={`${gstEnabled ? 'translate-x-4' : 'translate-x-0'
                } pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
            />
          </button>
          <span
            className="text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer select-none"
            onClick={() => setGstEnabled(!gstEnabled)}
          >
            Apply Standard GST Tax Calculation
          </span>
        </div>

        {/* Product Items Table */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Order Items & Frame Specifications
            </h3>
            <button
              type="button"
              onClick={addItemRow}
              className="no-print flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 text-xs font-bold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product Line</span>
            </button>
          </div>

          <div className="overflow-x-auto print:overflow-visible print:border-none border border-slate-200 dark:border-slate-800 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="whitespace-nowrap bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 text-xs font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <th className="px-3 py-3">Product / Frame Size</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3 w-20">Qty</th>
                  <th className="px-3 py-3">Price (₹)</th>
                  {gstEnabled && <th className="px-3 py-3 text-center">GST Tax (₹)</th>}
                  <th className="px-3 py-3 text-right">Line Total (₹)</th>
                  <th className="no-print px-3 py-3 text-center w-12">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {items.map((item, index) => (
                  <tr key={index} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">

                    {/* Product Selection */}
                    <td className="px-3 py-2.5">
                      <select
                        value={item.product_id}
                        onChange={(e) => handleItemChange(index, 'product_id', e.target.value)}
                        className={`w-full px-2.5 py-1.5 text-xs rounded-lg border text-slate-900 dark:text-white font-semibold focus:outline-none transition-colors ${Number(item.product_id) === 0
                          ? 'border-amber-400 dark:border-amber-600 bg-amber-50/40 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800'
                          }`}
                      >
                        <option value={0}>Select Frame Product...</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.product_name} (Normal ₹{p.price} | Glass ₹{p.glass_price})
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Category Selection with Static Frame Preview Cards */}
                    <td className="px-3 py-2.5">
                      <div className="no-print flex items-center space-x-1.5">
                        <button
                          type="button"
                          onClick={() => handleItemChange(index, 'category', 'Normal')}
                          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold transition-all cursor-pointer select-none ${item.category === 'Normal'
                            ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 shadow-sm ring-1 ring-indigo-500/30 scale-[1.02]'
                            : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 opacity-60 hover:opacity-100 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          title="Normal Wooden Frame (Matte Finish)"
                        >
                          <img
                            src="/normal_frame.png"
                            alt="Normal Frame"
                            className="w-5 h-5 rounded-md object-cover border border-slate-300 dark:border-slate-600 flex-shrink-0"
                          />
                          <span>Normal</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleItemChange(index, 'category', 'Glass')}
                          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold transition-all cursor-pointer select-none ${item.category === 'Glass'
                            ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 shadow-sm ring-1 ring-indigo-500/30 scale-[1.02]'
                            : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 opacity-60 hover:opacity-100 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          title="Glass Frame (Glossy Reflection)"
                        >
                          <img
                            src="/glass_frame.png"
                            alt="Glass Frame"
                            className="w-5 h-5 rounded-md object-cover border border-slate-300 dark:border-slate-600 flex-shrink-0"
                          />
                          <span>Glass</span>
                        </button>
                      </div>

                      {/* Printable Clean Text Output */}
                      <div className="hidden print:block font-bold text-xs text-slate-900 dark:text-white">
                        {item.category === 'Glass' ? 'Glass Frame' : 'Normal Frame'}
                      </div>
                    </td>

                    {/* Qty Input with Sideway - and + Controls */}
                    <td className="px-3 py-2.5">
                      <IncrementButton
                        type={"number"}
                        min={1}
                        minusOnClick={() => handleItemChange(index, 'quantity', Math.max(1, item.quantity - 1))}
                        plusOnClick={() => handleItemChange(index, 'quantity', item.quantity + 1)}
                        onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                        value={item.quantity}
                      />
                    </td>

                    {/* Price Display */}
                    <td className="px-3 py-2.5 font-medium text-slate-700 dark:text-slate-300">
                      ₹{item.price.toFixed(2)}
                    </td>

                    {/* GST Display & Per-Product GST Toggle */}
                    {gstEnabled && (
                      <td className="px-3 py-2.5 text-center">
                        <div className="flex items-center justify-center space-x-3">
                          <div className="flex items-center space-x-1.5 no-print">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={item.apply_gst !== false}
                              onClick={() => handleItemChange(index, 'apply_gst', item.apply_gst === false ? true : false)}
                              className={`${item.apply_gst !== false ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'
                                } relative inline-flex h-4 w-7 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                              title="Toggle GST for this item"
                            >
                              <span
                                aria-hidden="true"
                                className={`${item.apply_gst !== false ? 'translate-x-3' : 'translate-x-0'
                                  } pointer-events-none inline-block h-3 w-3 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                              />
                            </button>
                            <span
                              className={`text-[10px] font-bold cursor-pointer select-none ${item.apply_gst !== false ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}
                              onClick={() => handleItemChange(index, 'apply_gst', item.apply_gst === false ? true : false)}
                            >
                              {item.apply_gst !== false ? 'GST ON' : 'GST OFF'}
                            </span>
                          </div>

                          <span className={item.apply_gst !== false ? 'text-slate-700 dark:text-slate-300 font-semibold' : 'text-slate-400 line-through text-[11px]'}>
                            ₹{item.gst.toFixed(2)}
                          </span>
                        </div>
                      </td>
                    )}

                    {/* Line Total */}
                    <td className="px-3 py-2.5 text-right font-extrabold text-slate-900 dark:text-white">
                      ₹{item.total.toFixed(2)}
                    </td>

                    {/* Remove Action */}
                    <td className="no-print px-3 py-2.5 text-center">
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItemRow(index)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Payment Mode, Remarks & Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
                Payment Mode
              </label>

              {/* Modern Payment Mode Visual Cards */}
              <div className="no-print grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'Cash', label: 'Cash', img: '/payment_cash.png', desc: 'Currency Notes' },
                  { id: 'UPI', label: 'UPI / QR', img: '/payment_upi.png', desc: 'GPay / PhonePe' },
                  { id: 'Card', label: 'Card', img: '/payment_card.png', desc: 'Credit / Debit' },
                  { id: 'Net Banking', label: 'Net Bank', img: '/payment_netbanking.png', desc: 'Online Transfer' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPaymentMode(mode.id as any)}
                    className={`flex flex-col items-center p-2.5 rounded-2xl border transition-all cursor-pointer select-none ${paymentMode === mode.id
                      ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-900 dark:text-indigo-200 shadow-md ring-2 ring-indigo-500/20 scale-[1.02]'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-800'
                      }`}
                  >
                    <img
                      src={mode.img}
                      alt={mode.label}
                      className="w-10 h-10 object-contain rounded-xl mb-1.5 p-1 bg-white dark:bg-slate-900 shadow-sm border border-slate-200/80 dark:border-slate-700/80"
                    />
                    <span className="text-xs font-extrabold text-center leading-tight">
                      {mode.label}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 text-center font-medium">
                      {mode.desc}
                    </span>
                  </button>
                ))}
              </div>

              {/* Printable Clean Text Output */}
              <div className="hidden print:block font-bold text-xs text-slate-900 dark:text-white pt-1">
                Payment Mode: {paymentMode}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
                Remarks / Notes
              </label>
              <textarea
                rows={2}
                placeholder="Notes or special order requests..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Summary Box */}
          <div className="flex flex-col justify-end">
            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Subtotal:</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  ₹{summary.subtotal.toFixed(2)}
                </span>
              </div>

              {gstEnabled && (
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>GST Tax Amount:</span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    ₹{summary.gstAmount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-700 pt-2.5">
                <span>Grand Total:</span>
                <span className="text-indigo-600 dark:text-indigo-400 text-lg">
                  ₹{summary.grandTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons Footer */}
        <div className="no-print flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-indigo-600 dark:border-indigo-500 bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-xs font-bold transition-all shadow-sm"
          >
            Cancel / Back
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-extrabold shadow-lg transition-transform active:scale-95"
          >
            Save & Update Invoice
          </button>
        </div>

      </div>

    </div>
  );
}
