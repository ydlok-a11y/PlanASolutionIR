import React, { useState } from 'react';
import { Phone, Mail, ArrowRight, User, LogIn, LogOut, Shield, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/solutionsData';
import { PageRoute } from '../data/catalogData';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (initialNeed?: 'it_only' | 'pos_only' | 'both_bundle') => void;
  onOpenPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenConsultation,
  onOpenPortal,
}) => {
  const { user, isAdmin, signIn, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'pos', label: 'POS' },
    { id: 'startup', label: 'Startup IT' },
    { id: 'cctv', label: 'CCTV' },
    { id: 'infrastructure', label: 'Infrastructure' },
    { id: 'crm', label: 'CRM' },
    { id: 'onestop', label: 'One-Stop' },
    { id: 'products', label: 'Products' },
    { id: 'services', label: 'Services' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#f0f6fc]/95 backdrop-blur-md border-b border-blue-200/80 shadow-xs">
      {/* Top micro-bar for critical announcements and direct contact */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-xs py-1.5 px-4 sm:px-8 text-blue-100">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-amber-300 font-semibold whitespace-nowrap shrink-0">
              Website Under Construction
            </span>
            <span className="text-blue-300/40 hidden sm:inline">·</span>
            <span className="text-blue-200 hidden sm:inline font-medium">
              IT Services & POS Systems for Small Business
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 text-white hover:text-cyan-300 transition-colors font-medium whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-300" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="text-blue-400/40 hidden md:inline">·</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden md:flex items-center gap-1.5 text-blue-100 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-300" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:gap-8 h-16 sm:h-20">
          {/* Zone 1: Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 group focus:outline-none text-left whitespace-nowrap shrink-0"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-sm border border-blue-200/80 shrink-0 bg-indigo-900">
              <img
                src="/assets/aistudio/image_2ad69560.png"
                alt="Plan A Solution PAS logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.42]"
              />
            </div>
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors whitespace-nowrap shrink-0">
              PLAN A <span className="text-blue-600">SOLUTION</span>
            </span>
          </button>

          {/* Zone 2: Clean single-line sub-page links */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-4">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-semibold transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    isActive
                      ? 'text-blue-700 border-blue-600'
                      : 'text-slate-600 hover:text-slate-900 border-transparent hover:border-blue-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Auth & Primary Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenPortal}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-blue-200 hover:border-blue-400 text-slate-800 text-xs font-semibold shadow-2xs transition-all whitespace-nowrap shrink-0"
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
                  aria-label="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={signIn}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-blue-200 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-semibold shadow-2xs transition-all whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 text-blue-600" />
                <span>Sign In</span>
              </button>
            )}

            <button
              onClick={() => onOpenConsultation('both_bundle')}
              className="text-xs font-semibold text-white px-3.5 sm:px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden p-2 rounded-lg bg-white border border-blue-200 text-slate-700 hover:text-blue-700"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden pb-4 pt-2 border-t border-blue-200/70 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-blue-100/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {!user && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  signIn();
                }}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-blue-700 hover:bg-blue-100/70 flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In with Google</span>
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
