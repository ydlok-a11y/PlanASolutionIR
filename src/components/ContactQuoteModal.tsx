import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Phone, Mail, Clock, LogIn, UserCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/solutionsData';
import { BusinessType, QuoteFormData } from '../types';
import { useAuth } from '../context/AuthContext';
import { doc, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

interface ContactQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency';
  initialNotes?: string;
  calculatorConfig?: any;
}

export const ContactQuoteModal: React.FC<ContactQuoteModalProps> = ({
  isOpen,
  onClose,
  initialNeed = 'both_bundle',
  initialNotes = '',
  calculatorConfig,
}) => {
  const { user, signIn } = useAuth();
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: user?.displayName || '',
    email: user?.email || '',
    phone: '',
    companyName: '',
    businessType: 'retail',
    primaryNeed: initialNeed,
    locationsCount: 1,
    workstationsCount: 8,
    posCount: 2,
    timeframe: 'immediate',
    notes: initialNotes,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [inquiryId, setInquiryId] = useState('');
  const [emailStatus, setEmailStatus] = useState<'sent' | 'not_configured' | 'failed'>('sent');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (initialNeed) {
      setFormData((prev) => ({ ...prev, primaryNeed: initialNeed }));
    }
    if (initialNotes) {
      setFormData((prev) => ({ ...prev, notes: initialNotes }));
    }
    if (calculatorConfig) {
      setFormData((prev) => ({
        ...prev,
        businessType: calculatorConfig.businessType || prev.businessType,
        posCount: calculatorConfig.posCount || prev.posCount,
        workstationsCount: calculatorConfig.workstationsCount || prev.workstationsCount,
        notes: `Configured via interactive estimator: ${calculatorConfig.posCount} POS stations, ${calculatorConfig.workstationsCount} IT workstations, ${calculatorConfig.tier} tier (~$${calculatorConfig.estimatedMonthly}/mo). ${prev.notes}`.trim(),
      }));
    }
  }, [initialNeed, initialNotes, calculatorConfig, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.companyName) {
      setErrorMsg('Please fill in all required fields (Name, Email, Phone, Company).');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    const generatedId = `PL-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const inquiryPath = `inquiries/${generatedId}`;

    const newInquiry: Record<string, any> = {
      id: generatedId,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      companyName: formData.companyName.trim(),
      businessType: formData.businessType || 'retail',
      servicesNeeded: formData.primaryNeed || 'both_bundle',
      notes: (formData.notes || '').slice(0, 1000),
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (user?.uid) {
      newInquiry.userId = user.uid;
    }

    try {
      await setDoc(doc(db, 'inquiries', generatedId), newInquiry);
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMsg('Submission error. Please verify your connection.');
      handleFirestoreError(err, OperationType.CREATE, inquiryPath);
      return;
    }

    try {
      const notifyRes = await fetch('/api/inquiries/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryId: generatedId,
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          companyName: formData.companyName.trim(),
          businessType: formData.businessType || 'retail',
          primaryNeed: formData.primaryNeed || 'both_bundle',
          posCount: formData.posCount ?? 0,
          timeframe: formData.timeframe || 'immediate',
          notes: (formData.notes || '').slice(0, 2000),
        }),
      });

      const payload = await notifyRes.json().catch(() => ({}));
      if (notifyRes.ok && payload.delivered) {
        setEmailStatus('sent');
      } else if (payload.configured === false) {
        setEmailStatus('not_configured');
      } else {
        setEmailStatus('failed');
      }
    } catch {
      setEmailStatus('failed');
    }

    setInquiryId(generatedId);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-blue-200 rounded-2xl shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                PLAN A SOLUTION
              </span>
              <span className="text-blue-300">·</span>
              <span className="text-xs text-blue-100">Direct Consultation Request</span>
            </div>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Request Your Free IT & POS Assessment
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          /* Confirmation View */
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h4 className="text-2xl font-bold text-slate-900">Proposal Request Received</h4>
              <p className="text-xs text-slate-500 font-mono">
                REFERENCE CODE: <span className="text-blue-600 font-bold">{inquiryId}</span>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-left text-xs text-slate-700 space-y-2">
              <p>
                Thank you, <strong className="text-slate-900">{formData.fullName}</strong>. Your consultation request for <strong className="text-slate-900">{formData.companyName}</strong> has been logged in our system.
              </p>
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Engineer response within 2 business hours.</span>
              </div>
              {emailStatus === 'sent' && (
                <p className="text-slate-600 text-[11px] pt-1 border-t border-blue-200/60">
                  Email notification successfully sent to <strong className="text-blue-700">{COMPANY_INFO.email}</strong>.
                </p>
              )}
              {emailStatus === 'not_configured' && (
                <p className="text-amber-700 text-[11px] pt-1 border-t border-blue-200/60">
                  Saved in inquiry portal. Live email delivery to <strong className="text-blue-700">{COMPANY_INFO.email}</strong> requires SMTP or Resend credentials in server Secrets.
                </p>
              )}
              {emailStatus === 'failed' && (
                <p className="text-amber-700 text-[11px] pt-1 border-t border-blue-200/60">
                  Saved in inquiry portal, but email dispatch to <strong className="text-blue-700">{COMPANY_INFO.email}</strong> could not be completed automatically. Please call {COMPANY_INFO.phone} if urgent.
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="py-2.5 px-4 rounded-xl bg-white hover:bg-blue-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-blue-200 shadow-2xs"
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span>Call Dispatch Now: {COMPANY_INFO.phone}</span>
              </a>

              <button
                onClick={handleReset}
                className="py-2.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/20"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Input Form View */
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
            {errorMsg && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            {/* Authentication Bar inside Modal */}
            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              {user ? (
                <div className="flex items-center gap-2 text-slate-700">
                  <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Signed in as <strong className="text-slate-900">{user.displayName || user.email}</strong>
                  </span>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-slate-600 text-xs">
                    <LogIn className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Sign in with Google to link this inquiry to your account</span>
                  </div>
                  <button
                    type="button"
                    onClick={signIn}
                    className="px-3 py-1.5 rounded-lg bg-white border border-blue-200 hover:bg-blue-50 text-blue-700 font-bold text-xs shrink-0 transition-all shadow-2xs"
                  >
                    Sign in with Google
                  </button>
                </>
              )}
            </div>

            {/* Need Selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                What solution are you exploring? *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {[
                  { id: 'both_bundle', label: 'All-in-One IT + POS' },
                  { id: 'it_only', label: 'Managed IT Only' },
                  { id: 'pos_only', label: 'POS Systems Only' },
                  { id: 'emergency', label: 'Urgent Tech Support' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, primaryNeed: item.id as any })}
                    className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                      formData.primaryNeed === item.id
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                        : 'bg-white border-blue-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50/50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Henderson"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blue-50/40 border border-blue-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Company / Store Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Coffee & Roasters"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blue-50/40 border border-blue-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Business Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@yourcompany.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blue-50/40 border border-blue-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Direct Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blue-50/40 border border-blue-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            {/* Business Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Industry / Business Type
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value as BusinessType })}
                  className="w-full px-3 py-2 rounded-xl bg-blue-50/40 border border-blue-200 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                >
                  <option value="retail">Retail Store / Boutique</option>
                  <option value="restaurant">Restaurant / Cafe / Bar</option>
                  <option value="startup">Tech Startup / Digital Office</option>
                  <option value="service">Medical / Dental / Professional</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Estimated POS Stations
                </label>
                <select
                  value={formData.posCount}
                  onChange={(e) => setFormData({ ...formData, posCount: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-blue-50/40 border border-blue-200 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                >
                  <option value={0}>0 (IT only)</option>
                  <option value={1}>1 Terminal</option>
                  <option value={2}>2 Terminals</option>
                  <option value={3}>3 Terminals</option>
                  <option value={5}>4 - 6 Terminals</option>
                  <option value={10}>7+ Multi-lane / Multi-store</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Timeframe
                </label>
                <select
                  value={formData.timeframe}
                  onChange={(e) => setFormData({ ...formData, timeframe: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-blue-50/40 border border-blue-200 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                >
                  <option value="immediate">Immediate (Next 7 days)</option>
                  <option value="1_month">Within 30 Days</option>
                  <option value="planning">Planning / Research</option>
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Project Details or Current Pain Points (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about your current internet setup, existing POS vendor, number of staff laptops, or target opening date..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-blue-50/40 border border-blue-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
              />
            </div>

            {/* Direct Contact Notice */}
            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-slate-600 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>
                  Direct Inquiries: <strong className="text-slate-900">{COMPANY_INFO.email}</strong>
                </span>
              </div>
              <span className="text-[11px] text-slate-500 hidden sm:inline">No spam guaranteed</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Transmitting Request to Plana Dispatch...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit for Custom Proposal & Hardware Quote</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
