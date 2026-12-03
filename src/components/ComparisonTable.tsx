import React from 'react';
import { COMPARISON_DATA } from '../data/solutionsData';
import { Check, X, ArrowRight } from 'lucide-react';

interface ComparisonTableProps {
  onRequestQuote: () => void;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ onRequestQuote }) => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e8f2fc] border-b border-blue-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-700">
            <span>The Plan A Advantage</span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>Why Small Businesses Choose Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How Plan A Solution Compares
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Big telecom and massive POS payment giants treat small businesses like support ticket numbers. Here is how our hands-on engineering model differs.
          </p>
        </div>

        {/* Comparison Grid Table */}
        <div className="overflow-x-auto rounded-2xl border border-blue-200 bg-white shadow-xl shadow-blue-900/5">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-blue-200 bg-slate-50">
                <th className="p-4 sm:p-5 font-bold text-slate-800 w-1/4">Key Capability</th>
                <th className="p-4 sm:p-5 font-bold text-blue-800 bg-blue-100/50 border-x border-blue-200 w-2/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                    <span>Plan A Solution (All-in-One)</span>
                  </div>
                </th>
                <th className="p-4 sm:p-5 font-semibold text-slate-600 w-1/3">
                  Big-Box Legacy Providers
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-100">
              {COMPARISON_DATA.map((row, idx) => (
                <tr key={idx} className="hover:bg-blue-50/40 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">
                    {row.feature}
                  </td>
                  <td className="p-4 sm:p-5 text-slate-800 bg-blue-50/30 border-x border-blue-200 font-medium">
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{row.plana}</span>
                    </div>
                  </td>
                  <td className="p-4 sm:p-5 text-slate-600">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{row.bigBox}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onRequestQuote}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/20 transition-all"
          >
            <span>Experience the Plan A Difference — Schedule a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
