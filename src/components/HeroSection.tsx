import { useRef } from 'react';
import { ArrowDownLeft, MapPin, Phone, Star } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CENTER_INFO } from '../data/centerData';

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between bg-[#071526] text-white overflow-hidden pt-16 md:pt-20"
    >
      {/* Full-screen authentic center photograph backdrop with parallax & dark gradient scrim */}
      <motion.div
        style={{ y: backdropY }}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none will-change-transform"
      >
        <img
          src={CENTER_INFO.buildingPhotoSrc}
          alt=""
          className="w-full h-full object-cover object-[50%_55%] opacity-50 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#071526]/95 via-[#091c34]/80 to-[#071526]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071526] via-transparent to-[#071526]/70" />
      </motion.div>

      {/* Subtle floating geometric clinical accent rings (compositor-only) */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-28 left-16 w-72 h-72 rounded-full border border-[#7CB342]/15 pointer-events-none"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Right Column (RTL Primary): Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-300 font-medium"
            >
              <span className="w-8 h-[2px] bg-[#7CB342] shrink-0" aria-hidden="true" />
              <span>{CENTER_INFO.shortLocationAr}</span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline text-slate-200">{CENTER_INFO.officialMottoAr}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold text-white leading-[1.18] tracking-tight"
              style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.75rem)', textWrap: 'balance' }}
            >
              {CENTER_INFO.nameAr}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-xl sm:text-2xl lg:text-[28px] font-semibold text-[#9bd464] leading-snug"
            >
              {CENTER_INFO.heroSubtitleAr}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed"
            >
              بيئة تشخيصية متكاملة في قلب العاصمة صنعاء، تجمع بين خدمات التصوير بالرنين المغناطيسي
              والأشعة المقطعية والأشعة السينية والمختبرات الطبية لخدمة المراجعين والأطباء بأعلى درجات
              الموثوقية والاهتمام.
            </motion.p>

            {/* Two prominent requested interactive buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#195493] hover:bg-[#2068b5] text-white font-semibold text-base rounded-lg shadow-lg shadow-black/25 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>اكتشف خدماتنا</span>
                <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base rounded-lg backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>تواصل معنا</span>
              </a>
            </motion.div>
          </div>

          {/* Left Column (RTL Secondary): Authentic Center Building Architectural Showcase */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 hidden sm:block"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-xl overflow-hidden border border-white/15 bg-[#0b1f38] shadow-2xl">
              <div className="aspect-[4/4.1] relative overflow-hidden">
                <img
                  src={CENTER_INFO.buildingPhotoSrc}
                  alt="الواجهة الخارجية لمبنى مركز رواد اليمن الطبي التشخيصي في صنعاء"
                  className="w-full h-full object-cover object-[50%_20%]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071526]/95 via-[#071526]/15 to-transparent" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-300 mb-1">صورة حقيقية لمبنى المركز</p>
                  <p className="font-display font-bold text-sm sm:text-base text-white">
                    {CENTER_INFO.locationAr}
                  </p>
                </div>
                <a
                  href={CENTER_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="عرض الموقع على خرائط جوجل"
                  className="w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white shrink-0 transition-colors"
                >
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Full-Width Proof Strip */}
      <div className="relative z-10 border-t border-white/12 bg-[#061120]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-x-reverse lg:divide-white/12">
          <div className="lg:px-6 first:lg:pr-0">
            <div className="flex items-center gap-1.5 text-amber-400 text-sm font-bold tabular-nums">
              <Star className="w-4 h-4 fill-amber-400" aria-hidden="true" />
              <span>{CENTER_INFO.rating.score} / 5</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              تقييم خرائط جوجل ({CENTER_INFO.rating.reviewCount} تقييماً)
            </p>
          </div>

          <div className="lg:px-6">
            <div className="text-sm font-bold text-white tabular-nums">4 أقسام رئيسية</div>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              MRI · CT Scan · X-Ray · المختبرات
            </p>
          </div>

          <div className="lg:px-6">
            <a
              href={`tel:${CENTER_INFO.phones.mobiles[0].tel}`}
              dir="ltr"
              className="text-sm font-bold text-white hover:text-[#9bd464] transition-colors tabular-nums inline-block"
            >
              {CENTER_INFO.phones.mobiles[0].display}
            </a>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">استقبال الاستفسارات والواتساب</p>
          </div>

          <div className="lg:px-6 last:lg:pl-0">
            <div className="text-sm font-bold text-white">صنعاء — شارع الحرية</div>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">أمام السفارة السعودية، جولة المالية</p>
          </div>
        </div>
      </div>
    </section>
  );
}
