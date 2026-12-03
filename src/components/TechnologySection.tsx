import { useState } from 'react';
import { CheckCircle2, Cpu } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TECHNOLOGY_ITEMS } from '../data/centerData';

export function TechnologySection() {
  const [activeTechId, setActiveTechId] = useState(TECHNOLOGY_ITEMS[0].id);
  const activeTech =
    TECHNOLOGY_ITEMS.find((item) => item.id === activeTechId) ?? TECHNOLOGY_ITEMS[0];

  return (
    <section id="technology" className="py-20 lg:py-28 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="flex items-center gap-3 text-sm font-semibold text-[#195493]">
            <span className="w-6 h-[2px] bg-[#195493]" aria-hidden="true" />
            <span>03. الأجهزة والتقنيات</span>
          </div>
          <h2
            className="font-display font-bold text-slate-900 leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            تقنيات التصوير والتشخيص المخبري
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            تعمل وحدات المركز وفق منهجية مترابطة تجمع بين التصوير التشخيصي والفحص المخبري، لتزويد
            الطبيب المعالج بصورة واضحة ودقيقة للحالة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Right Column (RTL): Modality Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {TECHNOLOGY_ITEMS.map((item) => {
              const isSelected = item.id === activeTech.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTechId(item.id)}
                  className={`text-right p-5 rounded-xl border transition-all duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#0f3561] text-white border-[#0f3561] shadow-md'
                      : 'bg-slate-50/70 text-slate-800 border-slate-200 hover:bg-white hover:border-[#195493]/40'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-semibold mb-1 ${
                        isSelected ? 'text-[#9bd464]' : 'text-slate-500'
                      }`}
                    >
                      {item.order} · <span dir="ltr">{item.englishCode}</span>
                    </div>
                    <div className="font-display font-bold text-base sm:text-lg">
                      {item.titleAr}
                    </div>
                  </div>
                  <span
                    className="w-2.5 h-8 rounded-full shrink-0"
                    style={{ backgroundColor: item.accentHex }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Left Column (RTL): Active Modality Detail Showcase */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-9 flex flex-col justify-between gap-8"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#195493]">
                      <Cpu className="w-5 h-5" aria-hidden="true" />
                      <span dir="ltr">{activeTech.englishCode}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      القسم {activeTech.order} / 04
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                    {activeTech.titleAr}
                  </h3>

                  <p className="text-base text-slate-600 leading-relaxed">{activeTech.summaryAr}</p>

                  <div className="grid grid-cols-1 gap-3 pt-2">
                    {activeTech.focusPointsAr.map((point) => (
                      <div
                        key={point}
                        className="p-4 rounded-xl bg-white border border-slate-200/80 flex items-center gap-3 text-sm sm:text-base text-slate-800"
                      >
                        <CheckCircle2
                          className="w-5 h-5 shrink-0"
                          style={{ color: activeTech.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clean Technical Visual Strip (zero fabricated specs) */}
                <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
                  <span>المواصفات الفنية التفصيلية لكل جهاز متوفرة عبر استشارة فريق المركز</span>
                  <a
                    href="#contact"
                    className="font-semibold text-[#195493] hover:text-[#0f3561] transition-colors"
                  >
                    اسأل المختصين الآن
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
