import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  CheckCircle2,
  Globe,
  Megaphone,
  Share2,
  Smartphone,
  Store,
  Truck,
} from 'lucide-react';
import { PageRoute } from '../data/catalogData';
import { COMPANY_INFO } from '../data/solutionsData';

interface OneStopHubPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency',
    notes?: string
  ) => void;
}

type PillarFilter = 'all' | 'marketing_digital' | 'operations_systems';

interface OneStopModule {
  id: string;
  number: string;
  group: Exclude<PillarFilter, 'all'>;
  groupLabel: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  linkedPage?: PageRoute;
  linkedPageLabel?: string;
}

const ONE_STOP_MODULES: OneStopModule[] = [
  {
    id: 'website',
    number: '01',
    group: 'marketing_digital',
    groupLabel: 'IT Marketing & Web',
    title: 'Business Website & Online Storefront',
    tagline: 'Convert local search traffic into real phone calls, bookings, and online orders.',
    description:
      'Custom responsive websites engineered for speed, mobile usability, local SEO, and direct lead capture—connected to your domain, SSL, and analytics.',
    capabilities: [
      'Brand-tailored company webpage, landing pages & service catalogs',
      'Online product ordering, appointment booking & quote forms',
      'Google Business Profile, Search Console & conversion tracking setup',
    ],
  },
  {
    id: 'app',
    number: '02',
    group: 'marketing_digital',
    groupLabel: 'IT Marketing & Apps',
    title: 'Customer & Staff Mobile Apps',
    tagline: 'Put your brand in your customers’ pockets with loyalty, ordering, and mobile tools.',
    description:
      'Cross-platform mobile apps and installable web apps (PWAs) built for customer ordering, membership points, notifications, and on-the-go staff workflows.',
    capabilities: [
      'Mobile ordering, digital loyalty stamps, and push promo alerts',
      'Staff mobile tools for field intake, stock checks, and dispatch',
      'Real-time cloud sync with your website, CRM, and POS inventory',
    ],
  },
  {
    id: 'facebook',
    number: '03',
    group: 'marketing_digital',
    groupLabel: 'Paid Social Growth',
    title: 'Facebook Business & Meta Lead Ads',
    tagline: 'Turn targeted local Facebook campaigns directly into tracked CRM leads.',
    description:
      'Complete Facebook Business Manager, ad creative setup, Meta Pixel event tracking, and instant Lead Forms routed straight into your sales pipeline.',
    capabilities: [
      'Facebook Page optimization, Meta Pixel & Conversions API tracking',
      'Local geo-targeted ad campaigns for promotions, launches, and leads',
      'Direct lead-form sync into CRM follow-up queues without manual CSVs',
    ],
  },
  {
    id: 'social',
    number: '04',
    group: 'marketing_digital',
    groupLabel: 'Social Media Presence',
    title: 'Multi-Channel Social Media Marketing',
    tagline: 'Consistent Instagram, TikTok, and social campaigns tied to real store offers.',
    description:
      'Build steady local visibility across Instagram, Facebook, TikTok, and Google Updates with structured content calendars, promo graphics, and ROI tracking.',
    capabilities: [
      'Unified branding and promo campaigns across Instagram, Facebook & TikTok',
      'Trackable promo codes & landing links showing which posts drive sales',
      'Review generation & local community engagement workflows',
    ],
  },
  {
    id: 'crm',
    number: '05',
    group: 'operations_systems',
    groupLabel: 'Sales & Retention',
    title: 'Custom Scalable CRM',
    tagline: 'Link every marketing lead to sales records, follow-up tasks, payroll, and KPIs.',
    description:
      'High-speed custom CRM capable of handling 200,000+ records per month on a single PC server—connecting leads from your website and Facebook straight to closed revenue.',
    capabilities: [
      'Automated lead capture & follow-up reminders for your sales team',
      'Sales record linkage to rep commissions, payroll, and KPI summaries',
      'Full customer purchase history across web, app, and in-store POS',
    ],
    linkedPage: 'crm',
    linkedPageLabel: 'Explore CRM Page',
  },
  {
    id: 'pos',
    number: '06',
    group: 'operations_systems',
    groupLabel: 'In-Store Checkout',
    title: 'Point of Sale (POS) System',
    tagline: 'Fast countertop and handheld checkout synced with online and warehouse stock.',
    description:
      'Dual-screen countertop registers and mobile handheld terminals supporting contactless tap, kitchen routing, offline card safeguard, and unified accounting.',
    capabilities: [
      'Sub-second barcode scanning, tipping, and digital or printed receipts',
      'Automatic stock deduction synced with warehouse and online store',
      'LTE internet backup so card payments stay live during ISP drops',
    ],
    linkedPage: 'pos',
    linkedPageLabel: 'Open Live POS App',
  },
  {
    id: 'logistics',
    number: '07',
    group: 'operations_systems',
    groupLabel: 'Fulfillment & Delivery',
    title: 'Logistics & Delivery Dispatch',
    tagline: 'Coordinate order picking, delivery routing, and shipment updates in real time.',
    description:
      'Connect confirmed online, app, and CRM sales orders straight to packing slips, local driver dispatch, carrier tracking, and customer delivery notifications.',
    capabilities: [
      'Order routing from checkout confirmation to packing & dispatch',
      'Delivery status tracking, driver manifests & proof-of-delivery notes',
      'Automated SMS/email shipping updates tied to customer CRM profiles',
    ],
  },
  {
    id: 'warehouse',
    number: '08',
    group: 'operations_systems',
    groupLabel: 'Inventory Control',
    title: 'Warehouse Management System (WMS)',
    tagline: 'Control receiving, bin locations, multi-channel stock counts, and reorders.',
    description:
      'Prevent overselling and lost stock with handheld barcode receiving, real-time shelf/bin tracking, inter-branch transfers, and automated low-stock alerts.',
    capabilities: [
      'Handheld barcode receiving, cycle counts & bin-location mapping',
      'Real-time inventory sync across warehouse, retail POS & e-commerce',
      'Low-stock reorder thresholds & supplier purchase order tracking',
    ],
  },
];

export const OneStopHubPage: React.FC<OneStopHubPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [filter, setFilter] = useState<PillarFilter>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'website',
    'facebook',
    'crm',
    'pos',
    'warehouse',
  ]);

  const visibleModules = useMemo(() => {
    if (filter === 'all') return ONE_STOP_MODULES;
    return ONE_STOP_MODULES.filter((m) => m.group === filter);
  }, [filter]);

  const toggleModule = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedNames = useMemo(
    () => ONE_STOP_MODULES.filter((m) => selectedIds.includes(m.id)).map((m) => m.title),
    [selectedIds]
  );

  const getModuleIcon = (id: string) => {
    switch (id) {
      case 'website':
        return <Globe className="w-5 h-5 text-blue-600" />;
      case 'app':
        return <Smartphone className="w-5 h-5 text-blue-600" />;
      case 'facebook':
        return <Megaphone className="w-5 h-5 text-blue-600" />;
      case 'social':
        return <Share2 className="w-5 h-5 text-blue-600" />;
      case 'crm':
        return <BarChart3 className="w-5 h-5 text-blue-600" />;
      case 'pos':
        return <Store className="w-5 h-5 text-blue-600" />;
      case 'logistics':
        return <Truck className="w-5 h-5 text-blue-600" />;
      case 'warehouse':
        return <Boxes className="w-5 h-5 text-blue-600" />;
      default:
        return <Globe className="w-5 h-5 text-blue-600" />;
    }
  };

  const buildNotes = () =>
    selectedNames.length > 0
      ? `One-Stop Small Business Suite Inquiry (${selectedNames.length} modules): ${selectedNames.join(', ')}`
      : 'One-Stop Small Business IT Marketing & Operations Suite Inquiry';

  return (
    <div className="bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e7f1fb] min-h-[75vh] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb & Sub-page Links */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span aria-hidden="true" className="text-slate-400">/</span>
            <span className="font-bold text-slate-900">One-Stop IT & Marketing Suite</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold">
            <button
              onClick={() => onNavigate('crm')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Custom CRM</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <button
              onClick={() => onNavigate('pos')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Live POS App</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-blue-200/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>One-Stop Small Business Platform</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>IT Marketing + Operations Connected</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
              One-Stop IT, Digital Marketing & Operations Hub for Small Business
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Stop stitching together disconnected agencies and software vendors. Plan A Solution gives your small business one unified stack—from your website, mobile app, Facebook ads, and social media all the way to CRM, POS checkout, logistics, and warehouse inventory.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenConsultation('both_bundle', buildNotes())}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
            >
              <span>Request One-Stop Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* End-to-End Connected Flow Overview */}
        <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 shadow-sm shadow-blue-900/5 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Connected Growth-to-Fulfillment Pipeline
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                Every Click, Lead, Checkout & Shipment in One Connected System
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium tabular-nums">
              8 Integrated Capabilities · 1 Partner
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            <div className="p-4 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-1.5">
              <div className="font-bold text-blue-700 tabular-nums">Step 01 · Attract</div>
              <div className="text-sm font-extrabold text-slate-900">Facebook & Social Media</div>
              <p className="text-slate-600 leading-relaxed">
                Local Facebook campaigns, Instagram, and Google visibility bring customers straight to your webpage or app.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-1.5">
              <div className="font-bold text-blue-700 tabular-nums">Step 02 · Convert</div>
              <div className="text-sm font-extrabold text-slate-900">Website, App & CRM</div>
              <p className="text-slate-600 leading-relaxed">
                Inquiries and online orders flow straight into your CRM for instant sales lead follow-up and KPI tracking.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-1.5">
              <div className="font-bold text-blue-700 tabular-nums">Step 03 · Transact</div>
              <div className="text-sm font-extrabold text-slate-900">POS & Sales Payroll</div>
              <p className="text-slate-600 leading-relaxed">
                In-store and online sales sync automatically to revenue reports, commission calculations, and accounting.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-1.5">
              <div className="font-bold text-blue-700 tabular-nums">Step 04 · Deliver</div>
              <div className="text-sm font-extrabold text-slate-900">Warehouse & Logistics</div>
              <p className="text-slate-600 leading-relaxed">
                Warehouse stock updates immediately as orders move into packing, route dispatch, and delivery sign-off.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Controls + Selected Stack Summary */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 p-1 bg-white border border-blue-200 rounded-xl shadow-2xs overflow-x-auto">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
                }`}
              >
                All 8 Modules
              </button>
              <button
                onClick={() => setFilter('marketing_digital')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  filter === 'marketing_digital'
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
                }`}
              >
                Website, App, Facebook & Social
              </button>
              <button
                onClick={() => setFilter('operations_systems')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  filter === 'operations_systems'
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
                }`}
              >
                CRM, POS, Logistics & Warehouse
              </button>
            </div>

            <div className="text-xs font-semibold text-slate-600 tabular-nums">
              {selectedIds.length} of {ONE_STOP_MODULES.length} modules in your bundle
            </div>
          </div>

          {selectedNames.length > 0 && (
            <div className="bg-white border border-blue-300 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1">
                <div className="text-xs font-bold text-blue-700 uppercase tracking-wider tabular-nums">
                  Your One-Stop Bundle ({selectedNames.length} Selected)
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-800">
                  {selectedNames.join(' · ')}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => setSelectedIds([])}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 whitespace-nowrap shrink-0"
                >
                  Clear
                </button>
                <button
                  onClick={() => onOpenConsultation('both_bundle', buildNotes())}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get One-Stop Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 8 Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleModules.map((mod) => {
            const isSelected = selectedIds.includes(mod.id);
            return (
              <article
                key={mod.id}
                className={`bg-white rounded-2xl p-6 sm:p-7 border transition-colors flex flex-col justify-between gap-5 shadow-sm shadow-blue-900/5 ${
                  isSelected
                    ? 'border-blue-500 ring-1 ring-blue-500/20'
                    : 'border-blue-100 hover:border-blue-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-blue-700 tabular-nums">
                        {mod.number}. {mod.groupLabel}
                      </div>
                      <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        {mod.title}
                      </h2>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      {getModuleIcon(mod.id)}
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-slate-700">{mod.tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>

                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {mod.capabilities.map((cap, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => toggleModule(mod.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-blue-200 text-slate-700 hover:bg-blue-50/70'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Included in Bundle</span>
                      </>
                    ) : (
                      <span>Add to Bundle</span>
                    )}
                  </button>

                  {mod.linkedPage && mod.linkedPageLabel ? (
                    <button
                      onClick={() => onNavigate(mod.linkedPage!)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                    >
                      <span>{mod.linkedPageLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        onOpenConsultation(
                          'both_bundle',
                          `One-Stop Hub Module Inquiry: ${mod.title}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                    >
                      <span>Ask About This</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              One Partner for Growth & Operations
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Launch Your Website, Social Ads, CRM, POS, Logistics & Warehouse Together
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Call {COMPANY_INFO.phone} or email {COMPANY_INFO.email} to build a custom one-stop package tailored to your small business budget.
            </p>
          </div>

          <button
            onClick={() => onOpenConsultation('both_bundle', buildNotes())}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book One-Stop Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
