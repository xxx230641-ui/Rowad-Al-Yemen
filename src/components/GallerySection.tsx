import { useEffect, useState } from 'react';
import { Camera, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/centerData';

export function GallerySection() {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-sm font-semibold text-[#195493]">
              <span className="w-6 h-[2px] bg-[#195493]" aria-hidden="true" />
              <span>06. معرض الصور</span>
            </div>
            <h2
              className="font-display font-bold text-slate-900 leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              توثيق بصري أصيل لمبنى المركز وهويته
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              تُعرض هنا الصور الفوتوغرافية الحقيقية والمعتمدة لمركز رواد اليمن الطبي التشخيصي فقط،
              مع إطارات مخصصة لصور الأقسام الداخلية فور تزويدها رسمياً من المركز.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col justify-between ${item.aspectClass}`}
            >
              {item.imageSrc ? (
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`تكبير صورة: ${item.titleAr}`}
                  className="group relative flex-1 w-full text-right overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#195493]"
                >
                  <div className="w-full h-full min-h-[240px] max-h-[520px] overflow-hidden bg-slate-100">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-white/90 text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                    <p className="text-xs text-slate-200 mb-1">{item.categoryAr} · صورة حقيقية</p>
                    <h3 className="font-display font-bold text-base sm:text-lg leading-snug">
                      {item.titleAr}
                    </h3>
                    <p className="text-xs text-slate-200/90 mt-1 line-clamp-2">{item.captionAr}</p>
                  </div>
                </button>
              ) : (
                <div className="h-full min-h-[230px] medical-blueprint-surface p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold">{item.categoryAr}</span>
                    <span>بانتظار التوثيق الرسمي</span>
                  </div>

                  <div className="my-auto py-5 flex flex-col items-center text-center gap-2.5">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                      <Camera className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-800">
                      {item.titleAr}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">{item.captionAr}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Authentic Photos */}
      <AnimatePresence>
        {lightboxItem && lightboxItem.imageSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="إغلاق معاينة الصورة"
                className="absolute top-4 left-4 z-10 w-10 h-10 rounded-lg bg-slate-950/75 text-white hover:bg-slate-950 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[75vh] bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={lightboxItem.imageSrc}
                  alt={lightboxItem.imageAlt}
                  className="max-h-[75vh] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-5 bg-slate-900 text-white border-t border-white/10">
                <h3 id="lightbox-title" className="font-display font-bold text-lg">
                  {lightboxItem.titleAr}
                </h3>
                <p className="text-sm text-slate-300 mt-1">{lightboxItem.captionAr}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
