import { motion } from 'motion/react';
import { Award, Crosshair, MapPinned, PhoneCall } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/centerData';

const PILLAR_ICONS = [Crosshair, MapPinned, PhoneCall, Award];

function getAccentStyle(accent: 'blue' | 'green' | 'red') {
  switch (accent) {
    case 'green':
      return { color: '#689F38', bg: 'rgba(104, 159, 56, 0.1)' };
    case 'red':
      return { color: '#C82027', bg: 'rgba(200, 32, 39, 0.08)' };
    default:
      return { color: '#195493', bg: 'rgba(25, 84, 147, 0.09)' };
  }
}

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#0b1f38] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-sm font-semibold text-[#9bd464]">
              <span className="w-6 h-[2px] bg-[#9bd464]" aria-hidden="true" />
              <span>05. لماذا تختار مركز رواد اليمن؟</span>
            </div>
            <h2
              className="font-display font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              معايير واضحة تمنحكم الطمأنينة في كل فحص
            </h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
            لأن دقة التشخيص هي الخطوة الأولى نحو العلاج الصحيح، نحرص على وضوح الإجراءات وسهولة
            الوصول والتواصل المستمر.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const accent = getAccentStyle(item.accent);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-white/12 bg-white/5 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:bg-white/8 transition-colors duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={{ rotate: 4, scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center bg-white"
                      style={{ color: accent.color }}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </motion.div>
                    <span className="text-xs font-bold text-slate-400 tabular-nums">
                      {item.order}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white">{item.titleAr}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.descriptionAr}</p>
                </div>

                <div
                  className="h-0.5 w-12 rounded-full"
                  style={{ backgroundColor: accent.color }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
