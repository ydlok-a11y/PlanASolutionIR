import React, { useState } from 'react';
import { IT_SERVICES } from '../data/solutionsData';
import { ServiceItem } from '../types';
import {
  Headphones,
  Wifi,
  ShieldCheck,
  Cloud,
  DatabaseBackup,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Server,
  ChevronRight,
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onRequestQuote: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onRequestQuote,
}) => {
  const [filter, setFilter] = useState<'all' | 'it' | 'security' | 'cloud'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Headphones':
        return <Headphones className="w-5 h-5 text-blue-600" />;
      case 'Wifi':
        return <Wifi className="w-5 h-5 text-cyan-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-indigo-600" />;
      case 'DatabaseBackup':
        return <DatabaseBackup className="w-5 h-5 text-amber-600" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5 text-rose-600" />;
      default:
        return <Server className="w-5 h-5 text-blue-600" />;
    }
  };

  const filteredServices = IT_SERVICES.filter((svc) => {
    if (filter === 'all') return true;
    return svc.category === filter;
  });

  return (
    <section id="it-services" className="py-16 sm:py-24 bg-[#f0f6fc] border-b border-blue-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-700">
              <span>Managed Technology</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Startup & Small Business Focus</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Enterprise IT Services Without the Enterprise Overhead
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Never lose a day of business to computer crashes, printer failures, or dropped internet. We act as your complete outsourced IT department for a predictable monthly fee.
            </p>
          </div>

          {/* Filter Segmented Control */}
          <div className="inline-flex p-1 bg-white border border-blue-200 rounded-xl self-start md:self-auto shadow-2xs">
            <button
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                filter === 'all'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              All Services ({IT_SERVICES.length})
            </button>
            <button
              onClick={() => setFilter('it')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                filter === 'it'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Managed IT & Helpdesk
            </button>
            <button
              onClick={() => setFilter('security')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                filter === 'security'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Cybersecurity
            </button>
            <button
              onClick={() => setFilter('cloud')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                filter === 'cloud'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Cloud & Google/365
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className="rounded-2xl bg-white border border-blue-100 hover:border-blue-300 p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:shadow-blue-500/10 group"
              >
                <div>
                  {/* Top Bar inside card: Icon and Category label */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/70 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                      {service.category === 'it'
                        ? 'MANAGED IT'
                        : service.category === 'security'
                        ? 'SECURITY & COMPLIANCE'
                        : 'CLOUD INFRASTRUCTURE'}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  {/* Feature Checklist */}
                  <ul className="space-y-2 mb-4 text-xs text-slate-700">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expanded Full Explanation if toggled */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-2">
                      <p>{service.fullDesc}</p>
                      <div className="text-[11px] text-slate-700">
                        <strong className="text-slate-900">Recommended for: </strong>
                        {service.idealFor}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Card Actions */}
                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    className="text-xs text-slate-500 hover:text-slate-800 font-medium flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Less details' : 'Read details'}</span>
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                    />
                  </button>

                  <button
                    onClick={() => {
                      onSelectService(service);
                      onRequestQuote();
                    }}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 py-1 px-2.5 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Startup Fast-Track Callout Card */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 border border-blue-700/60 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-white shadow-xl shadow-blue-900/15">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-300 uppercase tracking-wider">
              <Rocket className="w-4 h-4" />
              <span>Opening a New Office or Storefront?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Get Your Complete IT & POS Stack Up in 48 to 72 Hours
            </h3>
            <p className="text-sm text-blue-100/90 max-w-2xl">
              We handle internet provider coordination, low-voltage wiring, Wi-Fi access points, POS terminals, and employee laptops so you can focus on opening day.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onRequestQuote}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all flex items-center gap-2"
            >
              <span>Schedule Onsite Site Survey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
