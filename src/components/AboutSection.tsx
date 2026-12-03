import { motion } from 'motion/react';
import { Building2, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { CENTER_INFO } from '../data/centerData';
import { AnimatedCounter } from './AnimatedCounter';

const VERIFIED_STATS = [
  {
    id: 'rating',
    value: 4.6,
    decimals: 1,
    suffix: ' / 5',
    labelAr: 'تقييم المركز على خرائط جوجل',
    subAr: 'بناءً على 19 تقييماً حقيقياً من المراجعين',
    accentColor: '#195493',
  },
  {
    id: 'departments',
    value: 4,
    decimals: 0,
    suffix: '',
    labelAr: 'وحدات تشخيصية ومخبرية معتمدة',
    subAr: 'الرنين، المقطعية، السينية، والمختبرات الطبية',
    accentColor: '#689F38',
  },
  {
    id: 'community',
    value: 34,
    decimals: 0,
    suffix: ' ألف+',
    labelAr: 'متابع عبر الصفحة الرسمية',
    subAr: 'تواصل مستمر عبر منصة فيسبوك الرسمية للمركز',
    accentColor: '#195493',
  },
  {
    id: 'channels',
    value: 4,
    decimals: 0,
    suffix: '',
    labelAr: 'خطوط اتصال مباشرة للمراجعين',
    subAr: 'رقما جوال وواتساب بالإضافة إلى خطين أرضيين',
    accentColor: '#C82027',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative & Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3 text-sm font-semibold text-[#195493]">
              <span className="w-6 h-[2px] bg-[#195493]" aria-hidden="true" />
              <span>01. من نحن</span>
            </div>

            <h2
              className="font-display font-bold text-slate-900 leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              مركز طبي تشخيصي متخصص في قلب العاصمة صنعاء
            </h2>

            {/* Thin 4-color brand signature rule */}
            <div className="flex h-1 w-40 rounded-full overflow-hidden" aria-hidden="true">
              <span className="flex-1 bg-[#195493]" />
              <span className="flex-1 bg-[#689F38]" />
              <span className="flex-1 bg-[#C82027]" />
              <span className="flex-1 bg-slate-900" />
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              تأسس <strong className="text-slate-900 font-semibold">{CENTER_INFO.nameAr}</strong>{' '}
              ليكون وجهة تشخيصية موثوقة للأطباء والمرضى في صنعاء، انطلاقاً من رؤيتنا الراسخة:
              «{CENTER_INFO.officialMottoAr}». نركز على تقديم فحوصات التصوير الطبي والتحاليل
              المخبرية بدقة عالية وإجراءات منظمة تحترم وقت المراجع وخصوصيته.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                <div className="flex items-center gap-2.5 text-slate-900 font-semibold text-sm mb-1.5">
                  <Building2 className="w-4 h-4 text-[#195493]" aria-hidden="true" />
                  <span>تشخيص متكامل في مكان واحد</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  تغطية شاملة لخدمات الرنين المغناطيسي والأشعة المقطعية والأشعة السينية والمختبرات.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                <div className="flex items-center gap-2.5 text-slate-900 font-semibold text-sm mb-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#689F38]" aria-hidden="true" />
                  <span>التزام بالسلامة والشفافية</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  بروتوكولات تعامل واضحة مع المرضى وتوجيه دقيق قبل كل فحص تشخيصي أو مخبري.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C82027]" aria-hidden="true" />
                <span>{CENTER_INFO.locationAr}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#689F38]" aria-hidden="true" />
                <span>رعاية موثوقة وتواصل مباشر</span>
              </span>
            </div>
          </motion.div>

          {/* Verified Statistics & Visual Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VERIFIED_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="p-6 rounded-xl border border-slate-200 bg-white hover:border-[#195493]/35 transition-colors duration-200"
                >
                  <div
                    className="w-8 h-1 rounded-full mb-4"
                    style={{ backgroundColor: stat.accentColor }}
                    aria-hidden="true"
                  />
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mb-2">
                    <AnimatedCounter
                      target={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 mb-1">{stat.labelAr}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{stat.subAr}</p>
                </div>
              ))}
            </div>

            {/* Official Center Identity Banner Card */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src={CENTER_INFO.coverBannerSrc}
                  alt={`الهوية الرسمية لـ ${CENTER_INFO.nameAr}`}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-xs text-slate-600 border-t border-slate-200 bg-white">
                <span className="font-medium text-slate-800">{CENTER_INFO.nameEn}</span>
                <span>الهوية البصرية المعتمدة للمركز</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
