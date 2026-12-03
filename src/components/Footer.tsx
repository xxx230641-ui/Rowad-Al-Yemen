import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { CENTER_INFO, NAV_LINKS } from '../data/centerData';
import { buildTelHref, buildWhatsAppUrl } from '../utils/contactHelpers';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071526] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-full bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={CENTER_INFO.logoSrc}
                  alt={`شعار ${CENTER_INFO.nameAr}`}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
              <div>
                <h2 className="font-display font-bold text-lg text-white">{CENTER_INFO.nameAr}</h2>
                <p className="text-xs text-slate-400">{CENTER_INFO.nameEn}</p>
              </div>
            </div>

            <p className="text-sm text-slate-300/90 leading-relaxed max-w-md">
              {CENTER_INFO.heroSubtitleAr} — نقدم خدمات التصوير بالرنين المغناطيسي والأشعة المقطعية
              والأشعة السينية والمختبرات الطبية في العاصمة صنعاء.
            </p>

            <div className="flex items-start gap-2 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-[#7CB342] shrink-0 mt-1" aria-hidden="true" />
              <span>{CENTER_INFO.locationAr}</span>
            </div>
          </div>

          {/* All 9 Section Links */}
          <div className="md:col-span-4">
            <h3 className="font-display font-bold text-sm text-white mb-4">أقسام الموقع</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Official Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm text-white">بيانات التواصل</h3>
            <ul className="space-y-2.5 text-sm">
              {CENTER_INFO.phones.mobiles.map((m) => (
                <li key={m.tel}>
                  <a
                    href={buildTelHref(m.tel)}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#7CB342]" aria-hidden="true" />
                    <span dir="ltr" className="tabular-nums">
                      {m.display}
                    </span>
                  </a>
                </li>
              ))}
              {CENTER_INFO.phones.landlines.map((l) => (
                <li key={l.tel}>
                  <a
                    href={buildTelHref(l.tel)}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    <span dir="ltr" className="tabular-nums">
                      {l.display}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
              <a
                href={CENTER_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <span>فيسبوك</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(CENTER_INFO.phones.mobiles[0].waDigits)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <span>واتساب</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={CENTER_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <span>خرائط جوجل</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © <span className="tabular-nums">{currentYear}</span> {CENTER_INFO.nameAr}. جميع الحقوق
            محفوظة.
          </p>
          <p>صنعاء — الجمهورية اليمنية</p>
        </div>
      </div>
    </footer>
  );
}
