import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Compass,
  Globe,
  Headphones,
  Laptop,
  Plus,
  Search,
  Store,
  Workflow,
} from 'lucide-react';
import {
  PageRoute,
  SERVICE_CATEGORIES,
  ServiceCategory,
  SERVICES_CATALOG,
} from '../data/catalogData';
import { COMPANY_INFO } from '../data/solutionsData';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency',
    notes?: string
  ) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES_CATALOG.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.deliverables.some((d) => d.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const toggleServiceSelection = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedServiceNames = useMemo(
    () =>
      SERVICES_CATALOG.filter((s) => selectedServiceIds.includes(s.id)).map(
        (s) => s.title
      ),
    [selectedServiceIds]
  );

  const getServiceIcon = (id: string) => {
    if (id.includes('automation')) return <Workflow className="w-5 h-5 text-blue-600" />;
    if (id.includes('consulting')) return <Compass className="w-5 h-5 text-blue-600" />;
    if (id.includes('pc-support')) return <Laptop className="w-5 h-5 text-blue-600" />;
    if (id.includes('it-support')) return <Headphones className="w-5 h-5 text-blue-600" />;
    if (id.includes('pos')) return <Store className="w-5 h-5 text-blue-600" />;
    if (id.includes('web-app')) return <Globe className="w-5 h-5 text-blue-600" />;
    if (id.includes('cctv')) return <Camera className="w-5 h-5 text-blue-600" />;
    return <Headphones className="w-5 h-5 text-blue-600" />;
  };

  return (
    <div className="bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e7f1fb] min-h-[75vh] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Breadcrumb & Page Switch */}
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
            <span className="font-bold text-slate-900">Services</span>
          </div>

          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Products Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-blue-200/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>Plan A Solution Services</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Office Automation, IT & PC Support, Consulting & Installation</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
              IT, Automation & Technical Services Under One Roof
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Whether you need office automation workflows, IT consulting, PC and helpdesk support, POS deployment, custom webpages and apps, or CCTV cabling—select the services you need and request a tailored plan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() =>
                onOpenConsultation(
                  'both_bundle',
                  selectedServiceNames.length > 0
                    ? `Selected Services: ${selectedServiceNames.join(', ')}`
                    : 'General Services Consultation from Services page'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
            >
              <span>
                {selectedServiceNames.length > 0
                  ? `Request Proposal (${selectedServiceNames.length} Selected)`
                  : 'Book Service Consultation'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 p-1 bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-2xs">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search automation, PC, CCTV, POS..."
              aria-label="Search services"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-blue-200 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Active Multi-Service Bundle Bar */}
        {selectedServiceNames.length > 0 && (
          <div className="bg-white border border-blue-300 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <div className="text-xs font-bold text-blue-700 uppercase tracking-wider tabular-nums">
                Selected for Custom Proposal ({selectedServiceNames.length})
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-800">
                {selectedServiceNames.join(' · ')}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setSelectedServiceIds([])}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 whitespace-nowrap shrink-0"
              >
                Clear
              </button>
              <button
                onClick={() =>
                  onOpenConsultation(
                    'both_bundle',
                    `Custom Service Bundle Request: ${selectedServiceNames.join(', ')}`
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Submit Bundle Request</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Services List */}
        {filteredServices.length === 0 ? (
          <div className="bg-white border border-blue-100 rounded-2xl p-12 text-center space-y-3">
            <p className="text-base font-bold text-slate-900">
              No services matched your search.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 underline"
            >
              Show all services
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredServices.map((service) => {
              const isSelected = selectedServiceIds.includes(service.id);
              return (
                <article
                  key={service.id}
                  className={`bg-white rounded-2xl p-6 sm:p-7 border transition-colors flex flex-col justify-between gap-6 shadow-sm shadow-blue-900/5 ${
                    isSelected ? 'border-blue-500 ring-1 ring-blue-500/20' : 'border-blue-100 hover:border-blue-300'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="text-xs font-semibold text-blue-700 tabular-nums">
                          {service.number}. {service.categoryLabel}
                        </div>
                        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                          {service.title}
                        </h2>
                      </div>

                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                        {getServiceIcon(service.id)}
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-slate-700">{service.summary}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>

                    <ul className="space-y-2 pt-2 border-t border-slate-100">
                      {service.deliverables.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <div className="text-xs text-slate-500">
                      <strong className="text-slate-700">Best suited for:</strong> {service.idealFor}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() =>
                          onOpenConsultation(
                            service.quoteNeed,
                            `Service Inquiry: ${service.title}`
                          )
                        }
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Inquire Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => toggleServiceSelection(service.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-blue-50 border-blue-500 text-blue-700'
                            : 'bg-white border-blue-200 text-slate-700 hover:bg-blue-50/70'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added to Bundle</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Bundle</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Cross-Navigation Banner to Products */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Looking for Hardware, POS, or Software?
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Browse POS Terminals, 4K CCTV Kits, Business Webpages & Custom Apps
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              View product specs or call us directly at {COMPANY_INFO.phone} ({COMPANY_INFO.email}) to bundle hardware and IT support together.
            </p>
          </div>

          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Go to Products Page</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
