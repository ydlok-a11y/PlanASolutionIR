import React, { useState, useEffect } from 'react';
import { X, Search, Filter, Clock, CheckCircle2, AlertCircle, RefreshCw, User, Mail, Phone, Building, LogIn, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { collection, query, where, getDocs, doc, updateDoc, onSnapshot, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

interface InquiriesPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenNewInquiry: () => void;
}

export const InquiriesPortalModal: React.FC<InquiriesPortalModalProps> = ({
  isOpen,
  onClose,
  onOpenNewInquiry,
}) => {
  const { user, isAdmin, signIn, signOut } = useAuth();
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (!user) {
      setInquiries([]);
      return;
    }

    setLoading(true);
    const inquiriesRef = collection(db, 'inquiries');
    const path = 'inquiries';

    // If admin, query all; if customer, query their own
    const q = isAdmin
      ? query(inquiriesRef, orderBy('createdAt', 'desc'))
      : query(inquiriesRef, where('userId', '==', user.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        // If query wasn't ordered by Firestore composite index, sort client-side
        items.sort((a: any, b: any) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        setInquiries(items);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, [isOpen, user, isAdmin]);

  if (!isOpen) return null;

  const handleUpdateStatus = async (inquiryId: string, newStatus: string) => {
    setUpdatingId(inquiryId);
    const docPath = `inquiries/${inquiryId}`;
    try {
      await updateDoc(doc(db, 'inquiries', inquiryId), {
        status: newStatus,
        updatedAt: new Date().toISOString(),
      });
      setUpdatingId(null);
    } catch (err) {
      setUpdatingId(null);
      handleFirestoreError(err, OperationType.UPDATE, docPath);
    }
  };

  const filteredInquiries = inquiries.filter((inq) => {
    if (statusFilter === 'all') return true;
    return inq.status === statusFilter;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-blue-200 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/10 text-cyan-300">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  PLAN A SOLUTION
                </span>
                <span className="text-blue-300">·</span>
                <span className="text-xs text-blue-100">
                  {isAdmin ? 'Admin Dispatch & Inquiries Portal' : 'Customer Account & Quotes Portal'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {isAdmin ? 'Manage Inquiries & Quote Requests' : 'Your Service Inquiries & Requests'}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <button
                onClick={signOut}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 hover:text-white text-xs font-medium transition-colors"
                title="Sign out of Firebase"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-5">
          {!user ? (
            /* Unauthenticated View */
            <div className="text-center py-12 px-4 max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mx-auto">
                <User className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-slate-900">Sign in to Access Inquiries</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sign in securely with your Google account to view the status of your IT and POS quote requests, or manage client dispatches if you are an administrator.
                </p>
              </div>
              <button
                onClick={signIn}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In with Google</span>
              </button>
            </div>
          ) : (
            /* Authenticated View */
            <div className="space-y-4">
              {/* User banner & quick filters */}
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'User'}
                      className="w-10 h-10 rounded-full border border-blue-300"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
                      {(user.displayName || user.email || 'U')[0].toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">
                        {user.displayName || 'Account User'}
                      </span>
                      {isAdmin ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-100 text-indigo-700 border border-indigo-200">
                          ADMINISTRATOR
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                          CLIENT
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-lg bg-white border border-blue-200 p-0.5 text-xs">
                    {['all', 'pending', 'contacted', 'resolved'].map((st) => (
                      <button
                        key={st}
                        onClick={() => setStatusFilter(st)}
                        className={`px-2.5 py-1 rounded-md font-semibold capitalize transition-all ${
                          statusFilter === st
                            ? 'bg-blue-600 text-white shadow-2xs'
                            : 'text-slate-600 hover:text-blue-600'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={onOpenNewInquiry}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs"
                  >
                    + New Request
                  </button>
                </div>
              </div>

              {/* Inquiries List */}
              {loading ? (
                <div className="text-center py-12 text-slate-500 flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                  <span>Loading inquiries from Firestore...</span>
                </div>
              ) : filteredInquiries.length === 0 ? (
                <div className="text-center py-12 px-4 rounded-2xl border-2 border-dashed border-blue-200/80 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">No inquiries found</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    {statusFilter !== 'all'
                      ? `There are no inquiries marked as "${statusFilter}".`
                      : "You haven't submitted any IT or POS service inquiries yet."}
                  </p>
                  <button
                    onClick={onOpenNewInquiry}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-all"
                  >
                    Submit an Inquiry Now
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-4 rounded-xl bg-white border border-blue-100 hover:border-blue-300 shadow-xs transition-all space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                            {inq.id}
                          </span>
                          <span className="text-xs font-bold text-slate-900">{inq.companyName}</span>
                          <span className="text-slate-400 text-xs">·</span>
                          <span className="text-xs text-slate-500">{inq.fullName}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                              inq.status === 'resolved'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                : inq.status === 'contacted'
                                ? 'bg-sky-100 text-sky-800 border border-sky-200'
                                : inq.status === 'in_review'
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : 'bg-slate-100 text-slate-800 border border-slate-200'
                            }`}
                          >
                            {inq.status || 'pending'}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {inq.createdAt ? new Date(inq.createdAt).toLocaleDateString() : ''}
                          </span>
                        </div>
                      </div>

                      {/* Inq details */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span className="truncate">{inq.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span>{inq.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-medium text-slate-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                          <span className="capitalize">{inq.servicesNeeded?.replace('_', ' ') || 'IT + POS'}</span>
                        </div>
                      </div>

                      {inq.notes && (
                        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700">
                          <span className="font-semibold text-slate-900 block text-[11px] mb-0.5">Notes:</span>
                          <p>{inq.notes}</p>
                        </div>
                      )}

                      {/* Admin Controls */}
                      {isAdmin && (
                        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500 font-medium text-[11px]">Admin Status Update:</span>
                          <div className="flex items-center gap-1.5">
                            {['pending', 'in_review', 'contacted', 'resolved'].map((st) => (
                              <button
                                key={st}
                                disabled={updatingId === inq.id}
                                onClick={() => handleUpdateStatus(inq.id, st)}
                                className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize transition-colors ${
                                  inq.status === st
                                    ? 'bg-slate-900 text-white'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
