import React, { useState } from 'react';
import { X, ShoppingBag, Coffee, CreditCard, CheckCircle2, RotateCcw, ArrowRight, Printer, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/solutionsData';

interface PosSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: () => void;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  category: string;
}

const CAFE_ITEMS = [
  { id: 'c1', name: 'Oat Milk Flat White', price: 5.25, category: 'Coffee' },
  { id: 'c2', name: 'Single Origin Cold Brew', price: 4.75, category: 'Coffee' },
  { id: 'c3', name: 'Matcha Green Tea Latte', price: 5.50, category: 'Tea' },
  { id: 'c4', name: 'Artisan Almond Croissant', price: 4.50, category: 'Bakery' },
  { id: 'c5', name: 'Avocado Toast w/ Chili', price: 11.00, category: 'Kitchen' },
  { id: 'c6', name: 'Breakfast Bagel Sandwich', price: 9.75, category: 'Kitchen' },
];

const RETAIL_ITEMS = [
  { id: 'r1', name: 'Canvas Everyday Tote', price: 28.00, category: 'Apparel' },
  { id: 'r2', name: 'Plan A Ceramic Coffee Tumbler', price: 24.50, category: 'Drinkware' },
  { id: 'r3', name: 'Hand-Poured Soy Candle', price: 22.00, category: 'Home' },
  { id: 'r4', name: 'Heavyweight Organic Tee', price: 34.00, category: 'Apparel' },
  { id: 'r5', name: 'Brass Minimalist Keychain', price: 16.50, category: 'Accessories' },
  { id: 'r6', name: 'Single-Batch Ethiopian Beans', price: 19.00, category: 'Pantry' },
];

export const PosSimulatorModal: React.FC<PosSimulatorModalProps> = ({ isOpen, onClose, onRequestQuote }) => {
  const [catalogMode, setCatalogMode] = useState<'cafe' | 'retail'>('cafe');
  const [cart, setCart] = useState<OrderItem[]>([
    { id: 'c1', name: 'Oat Milk Flat White', price: 5.25, qty: 1, category: 'Coffee' },
    { id: 'c4', name: 'Artisan Almond Croissant', price: 4.50, qty: 1, category: 'Bakery' },
  ]);
  const [tipPercent, setTipPercent] = useState<number>(18);
  const [paymentStep, setPaymentStep] = useState<'idle' | 'authorizing' | 'approved'>('idle');
  const [offlineModeSimulated, setOfflineModeSimulated] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentItems = catalogMode === 'cafe' ? CAFE_ITEMS : RETAIL_ITEMS;

  const addToCart = (item: { id: string; name: string; price: number; category: string }) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    if (paymentStep === 'approved') {
      setPaymentStep('idle');
    }
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as OrderItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
    setPaymentStep('idle');
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.08875;
  const tipAmount = catalogMode === 'cafe' ? (subtotal * tipPercent) / 100 : 0;
  const total = subtotal + tax + tipAmount;

  const handleSimulatePayment = () => {
    if (cart.length === 0) return;
    setPaymentStep('authorizing');
    setTimeout(() => {
      setPaymentStep('approved');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Terminal Header Bar */}
        <div className="bg-slate-950 border-b border-slate-800 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-semibold text-emerald-400">
                {offlineModeSimulated ? 'Offline Gateway Store & Forward Active' : 'Plan A Apex Terminal #1 Online'}
              </span>
            </div>
            <span className="text-slate-600">·</span>
            <span className="text-xs text-slate-400 hidden sm:inline">
              Firmware v4.8.2 / PCI-P2PE Certified
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setOfflineModeSimulated(!offlineModeSimulated)}
              className={`text-[11px] font-medium px-2.5 py-1 rounded transition-colors ${
                offlineModeSimulated
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
              }`}
              title="Test Plan A's ability to keep processing credit cards even when internet cuts out"
            >
              {offlineModeSimulated ? 'Simulating ISP Internet Cut (Offline Mode)' : 'Simulate Internet Outage'}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close terminal simulation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-bar: Business Mode Switcher */}
        <div className="bg-slate-900/90 px-4 sm:px-6 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-400">POS Profile:</span>
            <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800">
              <button
                onClick={() => {
                  setCatalogMode('cafe');
                  setCart([
                    { id: 'c1', name: 'Oat Milk Flat White', price: 5.25, qty: 1, category: 'Coffee' },
                    { id: 'c4', name: 'Artisan Almond Croissant', price: 4.50, qty: 1, category: 'Bakery' },
                  ]);
                  setPaymentStep('idle');
                }}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  catalogMode === 'cafe'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Cafe / Restaurant</span>
              </button>
              <button
                onClick={() => {
                  setCatalogMode('retail');
                  setCart([
                    { id: 'r1', name: 'Canvas Everyday Tote', price: 28.00, qty: 1, category: 'Apparel' },
                    { id: 'r2', name: 'Plana Ceramic Coffee Tumbler', price: 24.50, qty: 1, category: 'Drinkware' },
                  ]);
                  setPaymentStep('idle');
                }}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  catalogMode === 'retail'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Retail / Boutique</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-400 hidden md:block">
            Interactive Test Drive: Tap products on the left, simulate customer payment on the right.
          </p>
        </div>

        {/* Main Terminal Body: 2 Columns */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Column: Product Grid */}
          <div className="lg:col-span-7 p-4 sm:p-6 overflow-y-auto border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-900/60">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                {catalogMode === 'cafe' ? 'Quick Tap Menu (Cafe & Eatery)' : 'Merchandise Catalog (Retail)'}
              </h4>
              <span className="text-xs text-blue-400 font-mono">0.04s Instant Tap Response</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {currentItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => addToCart(item)}
                  className="p-3 rounded-xl bg-slate-800/80 hover:bg-slate-750 border border-slate-700/60 hover:border-blue-500/60 text-left transition-all group flex flex-col justify-between min-h-[105px] shadow-sm hover:shadow-blue-500/10 active:scale-95"
                >
                  <div>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                      {item.category}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-100 group-hover:text-blue-300 transition-colors line-clamp-2">
                      {item.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-700/40">
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      ${item.price.toFixed(2)}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400 group-hover:text-white">
                      + Add
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Quick Barcode Scan Simulation */}
            <div className="mt-5 p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="px-1.5 py-0.5 rounded bg-blue-900/40 text-blue-300 border border-blue-800/60 font-mono text-[10px]">
                  UPC SCAN
                </span>
                <span>Plan A Horizon 2D Scanner connected via USB HID</span>
              </div>
              <button
                onClick={() =>
                  addToCart({
                    id: 'scan-' + Date.now(),
                    name: 'Scanned Item: Signature Roast',
                    price: 18.5,
                    category: 'Scanned',
                  })
                }
                className="text-blue-400 hover:text-blue-300 font-semibold underline text-xs"
              >
                Simulate Laser Scan
              </button>
            </div>
          </div>

          {/* Right Column: Register Ticket & Payment Processing */}
          <div className="lg:col-span-5 p-4 sm:p-6 flex flex-col justify-between bg-slate-950/90 overflow-y-auto">
            {paymentStep === 'approved' ? (
              /* Approved Digital Receipt */
              <div className="flex-1 flex flex-col justify-between py-2">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-base font-bold text-white">Payment Approved</h3>
                  <p className="text-xs text-slate-400 font-mono">
                    EMV CONTACTLESS CHIP · AUTH #PL{Math.floor(100000 + Math.random() * 900000)}
                  </p>
                  {offlineModeSimulated && (
                    <div className="bg-amber-950/40 border border-amber-800/60 text-amber-300 text-xs px-3 py-1.5 rounded-lg text-left">
                      <strong>Offline Safeguard:</strong> Transaction encrypted & saved to Plan A local vault. Auto-settles when connection restores. Zero customer wait!
                    </div>
                  )}
                </div>

                {/* Digital Receipt Card */}
                <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 font-mono text-xs my-3 space-y-2">
                  <div className="text-center pb-2 border-b border-dashed border-slate-700">
                    <div className="font-bold text-slate-200">PLAN A DEMO MERCHANT</div>
                    <div className="text-slate-500 text-[11px]">{COMPANY_INFO.domain} · {COMPANY_INFO.phone}</div>
                  </div>

                  <div className="space-y-1 py-1 max-h-32 overflow-y-auto">
                    {cart.map((i) => (
                      <div key={i.id} className="flex justify-between text-slate-300">
                        <span>
                          {i.qty}x {i.name}
                        </span>
                        <span>${(i.price * i.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-dashed border-slate-700 space-y-1 text-slate-400 text-[11px]">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax (8.875%):</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    {catalogMode === 'cafe' && tipAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Customer Tip ({tipPercent}%):</span>
                        <span>${tipAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-white font-bold text-sm pt-1 border-t border-slate-700">
                      <span>TOTAL PAID:</span>
                      <span className="text-emerald-400">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => {
                      clearCart();
                      setPaymentStep('idle');
                    }}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>New Transaction / Reset</span>
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onRequestQuote();
                    }}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Deploy This POS Hardware to My Business</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Order in Progress */
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Current Order ({cart.reduce((s, i) => s + i.qty, 0)} items)
                    </span>
                    {cart.length > 0 && (
                      <button
                        onClick={clearCart}
                        className="text-xs text-rose-400 hover:text-rose-300 font-medium"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {/* Cart Items List */}
                  <div className="py-2 space-y-2 max-h-48 sm:max-h-56 overflow-y-auto">
                    {cart.length === 0 ? (
                      <div className="py-8 text-center text-slate-500 text-xs">
                        Order is empty. Tap items on the left to start.
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs"
                        >
                          <div className="flex-1 mr-2">
                            <p className="font-semibold text-slate-200">{item.name}</p>
                            <p className="text-slate-400 text-[11px]">${item.price.toFixed(2)} each</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center"
                            >
                              -
                            </button>
                            <span className="font-mono font-bold text-slate-200 w-4 text-center">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center"
                            >
                              +
                            </button>
                            <span className="font-mono font-bold text-slate-100 min-w-[50px] text-right">
                              ${(item.price * item.qty).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Subtotal, Tipping & Checkout Actions */}
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  {catalogMode === 'cafe' && (
                    <div>
                      <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                        Customer Display Tip Suggestion:
                      </span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[15, 18, 20, 25].map((pct) => (
                          <button
                            key={pct}
                            onClick={() => setTipPercent(pct)}
                            className={`py-1 text-xs font-semibold rounded-lg transition-colors ${
                              tipPercent === pct
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                            }`}
                          >
                            {pct}%
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal:</span>
                      <span className="font-mono">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Estimated Tax:</span>
                      <span className="font-mono">${tax.toFixed(2)}</span>
                    </div>
                    {catalogMode === 'cafe' && (
                      <div className="flex justify-between text-slate-400">
                        <span>Tip ({tipPercent}%):</span>
                        <span className="font-mono">${tipAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-white font-bold text-base pt-1 border-t border-slate-800">
                      <span>Due Now:</span>
                      <span className="text-emerald-400 font-mono">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {paymentStep === 'authorizing' ? (
                    <div className="w-full py-3 rounded-xl bg-blue-600/30 border border-blue-500 text-blue-200 text-xs font-semibold flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                      <span>Connecting to Plana Secure Gateway...</span>
                    </div>
                  ) : (
                    <button
                      onClick={handleSimulatePayment}
                      disabled={cart.length === 0}
                      className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        cart.length === 0
                          ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25 active:scale-[0.98]'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Simulate Contactless Tap / Apple Pay (${total.toFixed(2)})</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer info banner */}
        <div className="bg-slate-950 px-4 sm:px-6 py-2.5 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-slate-300 font-medium">Plan A Apex POS Hardware:</span>
            <span>Comes standard with dual screens, EMV reader, auto-cutter thermal printer & cash drawer.</span>
          </div>
          <button
            onClick={() => {
              onClose();
              onRequestQuote();
            }}
            className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
          >
            <span>Order POS Starter Kit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
