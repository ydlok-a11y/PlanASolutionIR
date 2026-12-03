import React from 'react';
import { Phone, Mail, ArrowRight, Laptop, Construction, User, LogIn, LogOut, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../data/solutionsData';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenConsultation: (initialNeed?: 'it_only' | 'pos_only' | 'both_bundle') => void;
  onOpenPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenPortal }) => {
  const { user, isAdmin, signIn, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-[#f0f6fc]/90 backdrop-blur-md border-b border-blue-200/80 shadow-xs">
      {/* Top micro-bar for critical announcements and direct contact */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-xs py-1.5 px-4 sm:px-8 text-blue-100">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              Website Under Construction
            </span>
            <span className="text-blue-300/40 hidden sm:inline">|</span>
            <span className="text-blue-200 hidden sm:inline font-medium">
              IT Services & POS Systems for Small Business
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 text-white hover:text-cyan-300 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-300" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="text-blue-400/40 hidden md:inline">·</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden md:flex items-center gap-1.5 text-blue-100 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-300" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 p-0.5 shadow-md shadow-blue-500/20 group-hover:shadow-blue-500/30 transition-all">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <div className="relative">
                  <Laptop className="w-5 h-5 text-blue-600 transition-transform group-hover:scale-95" />
                  <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-cyan-500 rounded-full border-2 border-white"></div>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                  PLAN A
                </span>
                <span className="text-xl font-bold tracking-tight text-blue-600">
                  SOLUTION
                </span>
              </div>
              <p className="text-[10px] tracking-wider uppercase font-semibold text-slate-500">
                IT Services & POS Systems
              </p>
            </div>
          </a>

          {/* User Auth & Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-800 text-xs font-semibold">
              <Construction className="w-3.5 h-3.5 text-amber-600" />
              <span>Under Construction</span>
            </div>

            {/* Authentication Control */}
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenPortal}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-blue-200 hover:border-blue-400 text-slate-800 text-xs font-semibold shadow-2xs transition-all"
                  title="Open Portal"
                >
                  {isAdmin ? (
                    <Shield className="w-3.5 h-3.5 text-indigo-600" />
                  ) : (
                    <User className="w-3.5 h-3.5 text-blue-600" />
                  )}
                  <span className="hidden sm:inline">
                    {isAdmin ? 'Admin Portal' : 'My Inquiries'}
                  </span>
                </button>

                <button
                  onClick={signOut}
                  className="p-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={signIn}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-blue-200 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-semibold shadow-2xs transition-all"
              >
                <LogIn className="w-3.5 h-3.5 text-blue-600" />
                <span>Sign In</span>
              </button>
            )}

            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700 px-3 py-2 rounded-lg border border-blue-200 bg-white hover:bg-blue-50 transition-all shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <button
              onClick={() => onOpenConsultation('both_bundle')}
              className="text-xs font-semibold text-white px-3.5 sm:px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
