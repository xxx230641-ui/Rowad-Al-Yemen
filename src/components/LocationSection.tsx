import { useState } from 'react';
import { Building2, ExternalLink, MapPin, Navigation, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { CENTER_INFO } from '../data/centerData';

export function LocationSection() {
  const [viewMode, setViewMode] = useState<'map' | 'exterior'>('map');

  return (
    <section id="location" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-sm font-semibold text-[#195493]">
              <span className="w-6 h-[2px] bg-[#195493]" aria-hidden="true" />
              <span>07. موقعنا</span>
            </div>
            <h2
              className="font-display font-bold text-slate-900 leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              موقع واضح يسهل الوصول إليه في صنعاء
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              يقع {CENTER_INFO.nameAr} في موقع مركزي على شارع الحرية أمام السفارة السعودية في منطقة
              جولة المالية.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="عرض الموقع"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'map'}
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-[#195493] text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              الخريطة التفاعلية
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'exterior'}
              onClick={() => setViewMode('exterior')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'exterior'
                  ? 'bg-[#195493] text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              واجهة المركز
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Address & Google Maps Rating Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                  <p className="text-xs text-slate-500 mb-1">تقييم خرائط جوجل الموثق</p>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-extrabold text-2xl text-slate-900 tabular-nums">
                      {CENTER_INFO.rating.score}
                    </span>
                    <span className="text-sm text-slate-500 tabular-nums">/ 5</span>
                    <div className="flex items-center gap-0.5 text-amber-400 mr-1" aria-hidden="true">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400/60" />
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-slate-600 tabular-nums">
                  {CENTER_INFO.rating.reviewCount} مراجعة
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#195493]/10 text-[#195493] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                      العنوان الكامل
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {CENTER_INFO.locationAr}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#689F38]/12 text-[#689F38] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                      معلم بارز لسهولة الوصول
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      أمام السفارة السعودية مباشرة، بالقرب من جولة المالية على الدائري الجنوبي —
                      شارع الحرية.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <a
                href={CENTER_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#195493] hover:bg-[#0f3561] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>احصل على الاتجاهات</span>
              </a>
              <a
                href={CENTER_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <span>خرائط جوجل</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Google Maps Frame or Verified Building Exterior */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden min-h-[420px] flex flex-col"
          >
            {viewMode === 'map' ? (
              <div className="relative flex-1 w-full min-h-[420px]">
                <iframe
                  title={`خريطة موقع ${CENTER_INFO.nameAr} في صنعاء`}
                  src={CENTER_INFO.googleMapsEmbedUrl}
                  className="w-full h-full min-h-[420px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative flex-1 w-full min-h-[420px] bg-slate-900 overflow-hidden">
                <img
                  src={CENTER_INFO.buildingPhotoSrc}
                  alt={`واجهة مبنى ${CENTER_INFO.nameAr}`}
                  className="w-full h-full max-h-[520px] object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                  <p className="text-xs text-slate-300 mb-1">صورة المبنى الموثقة على خرائط جوجل</p>
                  <p className="font-display font-bold text-base">{CENTER_INFO.locationAr}</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
