import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CENTER_INFO, NAV_LINKS } from '../data/centerData';
import { buildTelHref } from '../utils/contactHelpers';

const DESKTOP_NAV_ITEMS = [
  { id: 'home', label: 'الرئيسية', href: '#home' },
  { id: 'about', label: 'من نحن', href: '#about' },
  { id: 'services', label: 'خدماتنا الطبية', href: '#services' },
  { id: 'technology', label: 'الأجهزة والكادر', href: '#technology' },
  { id: 'location', label: 'موقعنا', href: '#location' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 text-slate-900 shadow-xs'
          : 'bg-[#071526]/70 backdrop-blur-md border-b border-white/10 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark with original Rowad Al-Yemen logo */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#195493] rounded-md"
        >
          <span className="w-10 h-10 rounded-full bg-white p-1 flex items-center justify-center shadow-xs border border-slate-200/70 shrink-0">
            <img
              src={CENTER_INFO.logoSrc}
              alt={`شعار ${CENTER_INFO.nameAr}`}
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0">
            {CENTER_INFO.shortNameAr}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-7">
          {DESKTOP_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[2px] after:transition-all after:duration-200 hover:after:w-full ${
                isScrolled
                  ? 'text-slate-700 hover:text-[#195493] after:bg-[#195493]'
                  : 'text-slate-100 hover:text-white after:bg-[#7CB342]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isScrolled
                ? 'bg-[#195493] text-white hover:bg-[#0f3561]'
                : 'bg-white text-[#0f3561] hover:bg-slate-100'
            }`}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>اتصل بنا</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors ${
              isScrolled
                ? 'text-slate-800 hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer covering all 9 sections */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white text-slate-900 border-b border-slate-200 shadow-lg"
          >
            <nav aria-label="قائمة الجوال" className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-[#195493] hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={buildTelHref(CENTER_INFO.phones.mobiles[0].tel)}
                className="col-span-2 mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-[#195493] text-white text-sm font-semibold rounded-lg hover:bg-[#0f3561] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {CENTER_INFO.phones.mobiles[0].display}
                </span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
