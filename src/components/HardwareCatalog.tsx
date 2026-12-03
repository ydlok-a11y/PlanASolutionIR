import React, { useState } from 'react';
import { HARDWARE_CATALOG } from '../data/solutionsData';
import { HardwareItem } from '../types';
import { ShieldCheck, Zap, ArrowRight, Monitor, Smartphone, Printer, ScanLine, Router } from 'lucide-react';

interface HardwareCatalogProps {
  onSelectHardware: (item: HardwareItem) => void;
  onRequestQuote: () => void;
}

export const HardwareCatalog: React.FC<HardwareCatalogProps> = ({
  onSelectHardware,
  onRequestQuote,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeItemId, setActiveItemId] = useState<string>(HARDWARE_CATALOG[0].id);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'terminal':
        return <Monitor className="w-4 h-4 text-blue-600" />;
      case 'mobile':
        return <Smartphone className="w-4 h-4 text-blue-600" />;
      case 'printer':
        return <Printer className="w-4 h-4 text-blue-600" />;
      case 'scanner':
        return <ScanLine className="w-4 h-4 text-blue-600" />;
      case 'networking':
        return <Router className="w-4 h-4 text-blue-600" />;
      default:
        return <Zap className="w-4 h-4 text-blue-600" />;
    }
  };

  const filteredItems = HARDWARE_CATALOG.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const activeItem = HARDWARE_CATALOG.find((i) => i.id === activeItemId) || HARDWARE_CATALOG[0];

  return (
    <section id="hardware" className="py-16 sm:py-24 bg-[#f0f6fc] border-b border-blue-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-700">
              <span>Industrial Grade Hardware</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Tested For 1M+ Transactions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Hardware Built to Handle Peak Hour Chaos
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Commercial-grade touchscreens with spill resistance, rapid thermal printing, and rugged handhelds built for accidental drops and non-stop shifts.
            </p>
          </div>

          {/* Category Filter */}
          <div className="inline-flex p-1 bg-white border border-blue-200 rounded-xl overflow-x-auto max-w-full shadow-2xs">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              All Hardware
            </button>
            <button
              onClick={() => setSelectedCategory('terminal')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === 'terminal'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Dual Terminals
            </button>
            <button
              onClick={() => setSelectedCategory('mobile')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === 'mobile'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Handheld POS
            </button>
            <button
              onClick={() => setSelectedCategory('printer')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === 'printer'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Printers & Scanners
            </button>
            <button
              onClick={() => setSelectedCategory('networking')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === 'networking'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Network Gateways
            </button>
          </div>
        </div>

        {/* Interactive Master-Detail Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Hardware List */}
          <div className="lg:col-span-5 space-y-3">
            {filteredItems.map((item) => {
              const isSelected = activeItemId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveItemId(item.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-white border-blue-600 shadow-md shadow-blue-500/10'
                      : 'bg-white/80 border-blue-200 hover:border-blue-400 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-blue-50">
                        {getCategoryIcon(item.category)}
                      </span>
                      <h3
                        className={`text-sm font-bold ${
                          isSelected ? 'text-blue-900' : 'text-slate-800'
                        }`}
                      >
                        {item.name}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-cyan-700 font-bold">
                      {item.highlight}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 pl-8 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column: Deep Spec Inspector of Selected Item */}
          <div className="lg:col-span-7 bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl shadow-blue-900/5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider block mb-1">
                  DETAILED SPECIFICATIONS
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900">{activeItem.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{activeItem.subtitle}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{activeItem.warranty}</span>
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {activeItem.description}
            </p>

            {/* Specifications Matrix Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Technical Architecture
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {activeItem.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-blue-50/60 border border-blue-100 flex flex-col justify-between"
                  >
                    <span className="text-slate-500 text-[11px] font-medium">{spec.label}</span>
                    <span className="text-slate-900 font-bold mt-0.5">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Connectivity Ports */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Connectivity & I/O Ports
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeItem.ports.map((port, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-mono text-xs font-medium"
                  >
                    {port}
                  </span>
                ))}
              </div>
            </div>

            {/* Hardware Inquiry Action */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-600">
                <span>Available standalone or bundled into our </span>
                <span className="text-blue-700 font-bold">Zero-Upfront Managed Plan</span>
              </div>

              <button
                onClick={() => {
                  onSelectHardware(activeItem);
                  onRequestQuote();
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
              >
                <span>Add {activeItem.name} to My Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
