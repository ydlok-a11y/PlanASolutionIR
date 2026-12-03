import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Barcode,
  Banknote,
  CheckCircle2,
  Coffee,
  CreditCard,
  Maximize2,
  Minus,
  Plus,
  Receipt,
  RotateCcw,
  Search,
  ShoppingBag,
  Trash2,
  Utensils,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/solutionsData';

interface PosAppSectionProps {
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle',
    notes?: string
  ) => void;
  onOpenFullscreen: () => void;
}

type BusinessProfile = 'cafe' | 'retail' | 'restaurant';
type PaymentMethod = 'card' | 'cash';
type CheckoutState = 'building' | 'authorizing' | 'receipt';

interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  price: number;
  category: string;
  stock: number;
}

interface CartLine extends CatalogProduct {
  qty: number;
}

const CATALOG_BY_PROFILE: Record<BusinessProfile, CatalogProduct[]> = {
  cafe: [
    { id: 'c1', sku: 'CF-101', name: 'Oat Milk Flat White', price: 5.25, category: 'Espresso', stock: 120 },
    { id: 'c2', sku: 'CF-102', name: 'Cold Brew Reserve', price: 4.95, category: 'Espresso', stock: 84 },
    { id: 'c3', sku: 'CF-103', name: 'Ceremonial Matcha Latte', price: 5.75, category: 'Tea', stock: 64 },
    { id: 'c4', sku: 'BK-201', name: 'Almond Butter Croissant', price: 4.5, category: 'Bakery', stock: 28 },
    { id: 'c5', sku: 'BK-202', name: 'Cardamom Morning Bun', price: 4.25, category: 'Bakery', stock: 19 },
    { id: 'c6', sku: 'KT-301', name: 'Sourdough Avocado Toast', price: 11.5, category: 'Kitchen', stock: 35 },
    { id: 'c7', sku: 'KT-302', name: 'Smoked Turkey Bagel Melt', price: 10.75, category: 'Kitchen', stock: 22 },
    { id: 'c8', sku: 'RT-401', name: 'House Espresso Beans (340g)', price: 19.5, category: 'Retail', stock: 42 },
    { id: 'c9', sku: 'RT-402', name: 'Insulated Travel Tumbler', price: 24.0, category: 'Retail', stock: 16 },
  ],
  retail: [
    { id: 'r1', sku: 'AP-110', name: 'Heavyweight Organic Tee', price: 34.0, category: 'Apparel', stock: 48 },
    { id: 'r2', sku: 'AP-112', name: 'Merino Crewneck Sweater', price: 88.0, category: 'Apparel', stock: 18 },
    { id: 'r3', sku: 'BG-204', name: 'Canvas Everyday Tote', price: 28.0, category: 'Bags', stock: 31 },
    { id: 'r4', sku: 'BG-209', name: 'Weatherproof Daypack', price: 74.0, category: 'Bags', stock: 12 },
    { id: 'r5', sku: 'HM-301', name: 'Cedar & Bergamot Candle', price: 24.5, category: 'Home', stock: 27 },
    { id: 'r6', sku: 'HM-305', name: 'Stoneware Pour-Over Mug', price: 22.0, category: 'Home', stock: 25 },
    { id: 'r7', sku: 'AC-401', name: 'Brass Minimalist Keyring', price: 16.5, category: 'Accessories', stock: 54 },
    { id: 'r8', sku: 'AC-408', name: 'Leather Card Wallet', price: 42.0, category: 'Accessories', stock: 21 },
    { id: 'r9', sku: 'GC-500', name: 'Store Gift Card ($50)', price: 50.0, category: 'Gift Card', stock: 99 },
  ],
  restaurant: [
    { id: 'q1', sku: 'MN-101', name: 'Wood-Fired Margherita', price: 18.0, category: 'Mains', stock: 40 },
    { id: 'q2', sku: 'MN-102', name: 'Crispy Chicken Sandwich', price: 15.5, category: 'Mains', stock: 36 },
    { id: 'q3', sku: 'MN-103', name: 'Harvest Quinoa Bowl', price: 16.25, category: 'Mains', stock: 29 },
    { id: 'q4', sku: 'SD-201', name: 'Truffle Parmesan Fries', price: 8.5, category: 'Sides', stock: 60 },
    { id: 'q5', sku: 'SD-202', name: 'Charred Caesar Salad', price: 11.0, category: 'Sides', stock: 32 },
    { id: 'q6', sku: 'DR-301', name: 'House Sparkling Lemonade', price: 4.75, category: 'Drinks', stock: 75 },
    { id: 'q7', sku: 'DR-302', name: 'Craft Ginger Beer', price: 5.25, category: 'Drinks', stock: 44 },
    { id: 'q8', sku: 'DS-401', name: 'Dark Chocolate Tiramisu', price: 9.5, category: 'Dessert', stock: 18 },
    { id: 'q9', sku: 'DS-402', name: 'Warm Apple Galette', price: 8.75, category: 'Dessert', stock: 14 },
  ],
};

const INITIAL_CART: Record<BusinessProfile, CartLine[]> = {
  cafe: [
    { ...CATALOG_BY_PROFILE.cafe[0], qty: 2 },
    { ...CATALOG_BY_PROFILE.cafe[3], qty: 1 },
  ],
  retail: [
    { ...CATALOG_BY_PROFILE.retail[2], qty: 1 },
    { ...CATALOG_BY_PROFILE.retail[5], qty: 1 },
  ],
  restaurant: [
    { ...CATALOG_BY_PROFILE.restaurant[0], qty: 1 },
    { ...CATALOG_BY_PROFILE.restaurant[5], qty: 2 },
  ],
};

const HST_RATE = 0.13;

export const PosAppSection: React.FC<PosAppSectionProps> = ({
  onOpenConsultation,
  onOpenFullscreen,
}) => {
  const [profile, setProfile] = useState<BusinessProfile>('cafe');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartLine[]>(INITIAL_CART.cafe);
  const [tipPercent, setTipPercent] = useState<number>(15);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cashTendered, setCashTendered] = useState<number | null>(null);
  const [offlineMode, setOfflineMode] = useState<boolean>(false);
  const [checkoutState, setCheckoutState] = useState<CheckoutState>('building');
  const [orderNumber, setOrderNumber] = useState<number>(1042);
  const [lastAuthCode, setLastAuthCode] = useState<string>('PL482910');

  const catalog = CATALOG_BY_PROFILE[profile];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(catalog.map((item) => item.category)));
    return ['All', ...unique];
  }, [catalog]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return catalog.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [catalog, searchQuery, selectedCategory]);

  const switchProfile = (nextProfile: BusinessProfile) => {
    setProfile(nextProfile);
    setSelectedCategory('All');
    setSearchQuery('');
    setCart(INITIAL_CART[nextProfile]);
    setTipPercent(nextProfile === 'retail' ? 0 : 15);
    setDiscountPercent(0);
    setCashTendered(null);
    setCheckoutState('building');
  };

  const addToCart = (product: CatalogProduct) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.id === product.id);
      if (existing) {
        return prev.map((line) =>
          line.id === product.id ? { ...line, qty: line.qty + 1 } : line
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    if (checkoutState === 'receipt') {
      setCheckoutState('building');
    }
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) => {
          if (line.id !== id) return line;
          const nextQty = line.qty + delta;
          return nextQty > 0 ? { ...line, qty: nextQty } : null;
        })
        .filter((line): line is CartLine => line !== null)
    );
  };

  const removeLine = (id: string) => {
    setCart((prev) => prev.filter((line) => line.id !== id));
  };

  const handleBarcodeScan = () => {
    const randomItem = catalog[Math.floor(Math.random() * catalog.length)];
    addToCart(randomItem);
  };

  const subtotal = cart.reduce((sum, line) => sum + line.price * line.qty, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const taxAmount = discountedSubtotal * HST_RATE;
  const tipAmount = profile === 'retail' ? 0 : (discountedSubtotal * tipPercent) / 100;
  const totalDue = discountedSubtotal + taxAmount + tipAmount;

  const effectiveCashTendered = cashTendered ?? Math.ceil(totalDue);
  const cashChange = Math.max(0, effectiveCashTendered - totalDue);

  const handleCharge = () => {
    if (cart.length === 0) return;
    if (paymentMethod === 'cash' && effectiveCashTendered < totalDue) return;

    setCheckoutState('authorizing');
    setLastAuthCode(`PL${Math.floor(100000 + Math.random() * 899999)}`);
    setTimeout(() => {
      setCheckoutState('receipt');
    }, 650);
  };

  const handleNewOrder = () => {
    setCart([]);
    setDiscountPercent(0);
    setCashTendered(null);
    setOrderNumber((prev) => prev + 1);
    setCheckoutState('building');
  };

  const itemCount = cart.reduce((sum, line) => sum + line.qty, 0);

  return (
    <section
      id="pos-app"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#e4effb] via-[#edf5fd] to-[#e7f1fb] border-b border-blue-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>Plan A POS Application</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Countertop, Tablet & Handheld</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Interactive Live Register</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
              Test Drive Our Point of Sale App
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Experience how your team rings up orders, scans barcodes, accepts contactless payments, and stays operational during internet interruptions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenFullscreen}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-slate-700 text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-2xs"
            >
              <Maximize2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Fullscreen Register</span>
            </button>

            <button
              onClick={() =>
                onOpenConsultation(
                  'pos_only',
                  `Interested in Plan A POS App (${profile} profile)`
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
            >
              <span>Request POS Setup</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Embedded POS App Container */}
        <div className="bg-white border border-blue-200 rounded-2xl shadow-xl shadow-blue-900/8 overflow-hidden">
          {/* POS Workstation Top Toolbar */}
          <div className="bg-slate-900 text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
            {/* Business Profile Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-800/90 border border-slate-700">
              <button
                onClick={() => switchProfile('cafe')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  profile === 'cafe'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Cafe & Bakery</span>
              </button>
              <button
                onClick={() => switchProfile('retail')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  profile === 'retail'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Retail Store</span>
              </button>
              <button
                onClick={() => switchProfile('restaurant')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  profile === 'restaurant'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Utensils className="w-3.5 h-3.5" />
                <span>Quick Service</span>
              </button>
            </div>

            {/* Register Status & Offline Failover Simulator */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono tabular-nums text-slate-300">
                Order #{orderNumber}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <button
                onClick={() => setOfflineMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  offlineMode
                    ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                    : 'bg-slate-800 border-slate-700 text-emerald-300 hover:bg-slate-700'
                }`}
                title="Toggle offline store-and-forward mode"
              >
                {offlineMode ? (
                  <>
                    <WifiOff className="w-3.5 h-3.5 text-amber-300" />
                    <span>Offline Store & Forward</span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Cloud Sync Connected</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main 2-Column POS Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Search, Category Filters & Product Grid */}
            <div className="lg:col-span-7 p-4 sm:p-6 bg-[#f7fbff] border-b lg:border-b-0 lg:border-r border-blue-100 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                {/* Search + Barcode Scan Row */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search product name, category, or SKU..."
                      aria-label="Search POS catalog"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-blue-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                    />
                  </div>
                  <button
                    onClick={handleBarcodeScan}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-2xs"
                  >
                    <Barcode className="w-4 h-4 text-blue-600" />
                    <span>Scan Random SKU</span>
                  </button>
                </div>

                {/* Category Filter Bar */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        selectedCategory === cat
                          ? 'bg-blue-600 text-white shadow-2xs'
                          : 'bg-white border border-blue-100 text-slate-600 hover:text-blue-700 hover:border-blue-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Product Grid */}
                {filteredProducts.length === 0 ? (
                  <div className="py-12 text-center bg-white rounded-xl border border-blue-100">
                    <p className="text-sm font-semibold text-slate-700">
                      No matching items found
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                      }}
                      className="mt-2 text-xs font-bold text-blue-600 hover:text-blue-700 underline"
                    >
                      Reset catalog filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => addToCart(product)}
                        className="group p-3.5 rounded-xl bg-white hover:bg-blue-50/70 border border-blue-100 hover:border-blue-400 text-left transition-all flex flex-col justify-between min-h-[108px] shadow-2xs active:scale-[0.98]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 mb-1">
                            <span className="truncate">{product.category}</span>
                            <span className="font-mono tabular-nums text-[10px] text-slate-400 shrink-0">
                              {product.sku}
                            </span>
                          </div>
                          <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                            {product.name}
                          </div>
                        </div>

                        <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-sm font-mono font-bold tabular-nums text-blue-700">
                            ${product.price.toFixed(2)}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 group-hover:text-blue-700">
                            + Add
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Clean POS Capabilities Strip */}
              <div className="pt-4 border-t border-blue-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
                <div>
                  <div className="font-bold text-slate-900">Real-Time Stock</div>
                  <div className="mt-0.5 text-[11px]">Syncs storefront & online catalog automatically.</div>
                </div>
                <div>
                  <div className="font-bold text-slate-900">Offline Safeguard</div>
                  <div className="mt-0.5 text-[11px]">Queues encrypted card taps if internet drops.</div>
                </div>
                <div>
                  <div className="font-bold text-slate-900">Instant Receipts</div>
                  <div className="mt-0.5 text-[11px]">Thermal print, SMS, or email in one tap.</div>
                </div>
              </div>
            </div>

            {/* Right Column: Active Order Register & Payment */}
            <div className="lg:col-span-5 p-4 sm:p-6 bg-white flex flex-col justify-between">
              {checkoutState === 'receipt' ? (
                <div className="flex-1 flex flex-col justify-between gap-5">
                  <div className="text-center space-y-2 pt-2">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Payment Completed
                    </h3>
                    <div className="text-xs text-slate-500 font-mono tabular-nums">
                      Order #{orderNumber} · {paymentMethod === 'card' ? `EMV Auth ${lastAuthCode}` : 'Cash Drawer Open'}
                    </div>
                    {offlineMode && (
                      <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-left">
                        <strong>Queued Offline:</strong> Saved locally with encryption and will settle automatically once cloud sync resumes.
                      </div>
                    )}
                  </div>

                  {/* Receipt Summary */}
                  <div className="bg-[#f8fbff] border border-blue-100 rounded-xl p-4 font-mono text-xs space-y-2.5">
                    <div className="text-center pb-2 border-b border-dashed border-blue-200">
                      <div className="font-bold text-slate-900">{COMPANY_INFO.name.toUpperCase()}</div>
                      <div className="text-[11px] text-slate-500">
                        {COMPANY_INFO.domain} · {COMPANY_INFO.phone}
                      </div>
                    </div>

                    <div className="space-y-1.5 max-h-40 overflow-y-auto py-1">
                      {cart.map((line) => (
                        <div key={line.id} className="flex justify-between gap-2 text-slate-700 tabular-nums">
                          <span className="truncate">
                            {line.qty}x {line.name}
                          </span>
                          <span className="shrink-0">${(line.price * line.qty).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-dashed border-blue-200 space-y-1 text-[11px] text-slate-500 tabular-nums">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-blue-700">
                          <span>Discount ({discountPercent}%)</span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>HST (13%)</span>
                        <span>${taxAmount.toFixed(2)}</span>
                      </div>
                      {tipAmount > 0 && (
                        <div className="flex justify-between text-emerald-700">
                          <span>Tip ({tipPercent}%)</span>
                          <span>${tipAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-blue-200">
                        <span>Total Paid</span>
                        <span className="text-emerald-700">${totalDue.toFixed(2)}</span>
                      </div>
                      {paymentMethod === 'cash' && (
                        <div className="flex justify-between text-slate-600 pt-1">
                          <span>Cash Tendered / Change</span>
                          <span>
                            ${effectiveCashTendered.toFixed(2)} / ${cashChange.toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      onClick={handleNewOrder}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Start New Sale</span>
                    </button>
                    <button
                      onClick={() =>
                        onOpenConsultation(
                          'pos_only',
                          `Completed live POS test order #${orderNumber} (${profile} profile)`
                        )
                      }
                      className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <Receipt className="w-4 h-4" />
                      <span>Deploy Plan A POS in Your Store</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-between gap-4">
                  {/* Cart Header + Line Items */}
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div className="text-sm font-extrabold text-slate-900 tabular-nums">
                        Current Ticket ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                      </div>
                      {cart.length > 0 && (
                        <button
                          onClick={() => setCart([])}
                          className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                        >
                          Clear Ticket
                        </button>
                      )}
                    </div>

                    <div className="py-3 space-y-2 max-h-60 overflow-y-auto">
                      {cart.length === 0 ? (
                        <div className="py-10 text-center text-xs text-slate-500">
                          Tap any item on the left or scan a SKU to start a sale.
                        </div>
                      ) : (
                        cart.map((line) => (
                          <div
                            key={line.id}
                            className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#f8fbff] border border-blue-100 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="font-bold text-slate-900 truncate">{line.name}</div>
                              <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                                ${line.price.toFixed(2)} each
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                onClick={() => updateQty(line.id, -1)}
                                aria-label={`Decrease quantity of ${line.name}`}
                                className="w-7 h-7 rounded-lg bg-white border border-blue-200 hover:bg-blue-50 text-slate-700 flex items-center justify-center"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-5 text-center font-mono font-bold tabular-nums text-slate-900">
                                {line.qty}
                              </span>
                              <button
                                onClick={() => updateQty(line.id, 1)}
                                aria-label={`Increase quantity of ${line.name}`}
                                className="w-7 h-7 rounded-lg bg-white border border-blue-200 hover:bg-blue-50 text-slate-700 flex items-center justify-center"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                              <span className="w-14 text-right font-mono font-bold tabular-nums text-slate-900">
                                ${(line.price * line.qty).toFixed(2)}
                              </span>
                              <button
                                onClick={() => removeLine(line.id)}
                                aria-label={`Remove ${line.name}`}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Discounts, Tipping, Totals & Payment */}
                  <div className="pt-3 border-t border-slate-100 space-y-3.5">
                    {/* Quick Discount or Tip Controls */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                          Promo Discount
                        </span>
                        <div className="grid grid-cols-3 gap-1">
                          {[0, 5, 10].map((pct) => (
                            <button
                              key={pct}
                              onClick={() => setDiscountPercent(pct)}
                              className={`py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                                discountPercent === pct
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {pct === 0 ? 'None' : `${pct}%`}
                            </button>
                          ))}
                        </div>
                      </div>

                      {profile !== 'retail' && (
                        <div>
                          <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                            Customer Tip
                          </span>
                          <div className="grid grid-cols-4 gap-1">
                            {[0, 15, 18, 20].map((pct) => (
                              <button
                                key={pct}
                                onClick={() => setTipPercent(pct)}
                                className={`py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                                  tipPercent === pct
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                              >
                                {pct}%
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Payment Method Switch */}
                    <div>
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                        Payment Method
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setPaymentMethod('card')}
                          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs font-bold transition-colors ${
                            paymentMethod === 'card'
                              ? 'bg-blue-50 border-blue-500 text-blue-700'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'
                          }`}
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          <span>Tap / Chip Card</span>
                        </button>
                        <button
                          onClick={() => setPaymentMethod('cash')}
                          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs font-bold transition-colors ${
                            paymentMethod === 'cash'
                              ? 'bg-blue-50 border-blue-500 text-blue-700'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'
                          }`}
                        >
                          <Banknote className="w-3.5 h-3.5" />
                          <span>Cash Tender</span>
                        </button>
                      </div>

                      {paymentMethod === 'cash' && cart.length > 0 && (
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                          <div className="flex items-center gap-1.5">
                            <span className="text-slate-600 font-medium">Cash:</span>
                            {[Math.ceil(totalDue), 20, 50, 100]
                              .filter((v, idx, arr) => v >= totalDue && arr.indexOf(v) === idx)
                              .slice(0, 3)
                              .map((amount) => (
                                <button
                                  key={amount}
                                  onClick={() => setCashTendered(amount)}
                                  className={`px-2 py-1 rounded-md font-mono font-bold tabular-nums ${
                                    effectiveCashTendered === amount
                                      ? 'bg-slate-900 text-white'
                                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                                  }`}
                                >
                                  ${amount}
                                </button>
                              ))}
                          </div>
                          <span className="font-mono font-bold tabular-nums text-emerald-700">
                            Change: ${cashChange.toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Numeric Summary */}
                    <div className="space-y-1 text-xs tabular-nums">
                      <div className="flex justify-between text-slate-500">
                        <span>Subtotal</span>
                        <span className="font-mono">${subtotal.toFixed(2)}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-blue-700">
                          <span>Discount ({discountPercent}%)</span>
                          <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-slate-500">
                        <span>HST (13%)</span>
                        <span className="font-mono">${taxAmount.toFixed(2)}</span>
                      </div>
                      {profile !== 'retail' && (
                        <div className="flex justify-between text-slate-500">
                          <span>Tip ({tipPercent}%)</span>
                          <span className="font-mono">${tipAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between items-baseline text-base font-extrabold text-slate-900 pt-2 border-t border-slate-100">
                        <span>Total Due</span>
                        <span className="font-mono text-lg text-blue-700">
                          ${totalDue.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Charge CTA */}
                    {checkoutState === 'authorizing' ? (
                      <div className="w-full py-3 rounded-xl bg-blue-50 border border-blue-300 text-blue-800 text-xs font-bold flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <span>
                          {offlineMode
                            ? 'Encrypting Offline Transaction...'
                            : 'Authorizing Payment...'}
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={handleCharge}
                        disabled={cart.length === 0}
                        className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all tabular-nums ${
                          cart.length === 0
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                        }`}
                      >
                        {paymentMethod === 'card' ? (
                          <CreditCard className="w-4 h-4" />
                        ) : (
                          <Banknote className="w-4 h-4" />
                        )}
                        <span>
                          {paymentMethod === 'card'
                            ? `Charge Card $${totalDue.toFixed(2)}`
                            : `Complete Cash Sale $${totalDue.toFixed(2)}`}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
