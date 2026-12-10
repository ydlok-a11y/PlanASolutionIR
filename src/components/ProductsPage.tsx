import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Cpu,
  Globe,
  Laptop,
  Play,
  Search,
  Smartphone,
  Store,
} from 'lucide-react';
import {
  PageRoute,
  PRODUCT_CATEGORIES,
  ProductCategory,
  PRODUCTS_CATALOG,
} from '../data/catalogData';
import { COMPANY_INFO } from '../data/solutionsData';

interface ProductsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency',
    notes?: string
  ) => void;
  onOpenPosSimulator: () => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenPosSimulator,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS_CATALOG.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getProductIcon = (id: string, category: ProductCategory) => {
    if (id.includes('app')) return <Smartphone className="w-5 h-5 text-blue-600" />;
    if (id.includes('webpage')) return <Globe className="w-5 h-5 text-blue-600" />;
    switch (category) {
      case 'pos':
        return <Store className="w-5 h-5 text-blue-600" />;
      case 'cctv':
        return <Camera className="w-5 h-5 text-blue-600" />;
      case 'web_app':
        return <Globe className="w-5 h-5 text-blue-600" />;
      case 'hardware':
        return id.includes('workstation') ? (
          <Laptop className="w-5 h-5 text-blue-600" />
        ) : (
          <Cpu className="w-5 h-5 text-blue-600" />
        );
      default:
        return <Store className="w-5 h-5 text-blue-600" />;
    }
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
            <span className="font-bold text-slate-900">Products</span>
          </div>

          <button
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Services Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-blue-200/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>Plan A Solution Product Catalog</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>POS, CCTV, Webpages, Apps & Hardware</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
              Business Products Built for Daily Operations
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              From dual-screen POS terminals and 4K CCTV security systems to custom business webpages, mobile apps, and commercial office networking—configured and supported by one team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenPosSimulator}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-2xs"
            >
              <Play className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
              <span>Launch POS App Demo</span>
            </button>
            <button
              onClick={() =>
                onOpenConsultation('both_bundle', 'Product catalog inquiry from Products page')
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
            >
              <span>Request Product Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 p-1 bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-2xs">
            {PRODUCT_CATEGORIES.map((cat) => (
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
              placeholder="Search POS, CCTV, app, webpage..."
              aria-label="Search products"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-blue-200 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-blue-100 rounded-2xl p-12 text-center space-y-3">
            <p className="text-base font-bold text-slate-900">
              No products matched your current filter.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 underline"
            >
              Show all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-7 shadow-sm shadow-blue-900/5 flex flex-col justify-between gap-6 hover:border-blue-300 transition-colors"
              >
                <div className="space-y-4">
                  {/* Top Row: Icon + Unboxed Metadata */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
                        <span className="text-blue-700">{product.categoryLabel}</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span>{product.deploymentType}</span>
                      </div>
                      <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        {product.name}
                      </h2>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      {getProductIcon(product.id, product.category)}
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-slate-700">{product.tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

                  {/* Features List */}
                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {product.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="text-xs text-slate-500">
                    <strong className="text-slate-700">Ideal for:</strong> {product.idealFor}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() =>
                        onOpenConsultation(
                          product.quoteNeed,
                          `Product Inquiry: ${product.name}`
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {product.hasPosDemo && (
                      <button
                        onClick={onOpenPosSimulator}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Play className="w-3.5 h-3.5 fill-blue-700" />
                        <span>Try Interactive POS App</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Cross-Navigation Banner to Services */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Need Installation, Support, or Strategy?
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Pair Any Product with Office Automation, IT & PC Support, or Consulting
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore our Services page for office automation workflows, IT consulting, PC support, CCTV installation, and custom web/app maintenance—or call {COMPANY_INFO.phone}.
            </p>
          </div>

          <button
            onClick={() => onNavigate('services')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Go to Services Page</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
