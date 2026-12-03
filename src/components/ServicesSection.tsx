import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpLeft,
  Camera,
  Check,
  FlaskConical,
  Layers,
  MessageCircle,
  Phone,
  Plus,
  ScanLine,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CENTER_INFO,
  FUTURE_EXPANSION_NOTE,
  MEDICAL_SERVICES,
  type MedicalService,
  type ServiceCategory,
} from '../data/centerData';
import { buildTelHref, buildWhatsAppUrl, filterServicesByCategory } from '../utils/contactHelpers';

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'جميع الخدمات' },
  { id: 'imaging', label: 'التصوير الطبي' },
  { id: 'laboratory', label: 'المختبرات الطبية' },
];

function ServiceIcon({ iconKey, className }: { iconKey: MedicalService['iconKey']; className?: string }) {
  switch (iconKey) {
    case 'mri':
      return <Activity className={className} aria-hidden="true" />;
    case 'ct':
      return <Layers className={className} aria-hidden="true" />;
    case 'xray':
      return <ScanLine className={className} aria-hidden="true" />;
    case 'lab':
      return <FlaskConical className={className} aria-hidden="true" />;
  }
}

function getAccentHex(accent: MedicalService['accentColor']): string {
  switch (accent) {
    case 'green':
      return '#689F38';
    case 'red':
      return '#C82027';
    default:
      return '#195493';
  }
}

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<MedicalService | null>(null);

  const visibleServices = filterServicesByCategory(MEDICAL_SERVICES, activeFilter);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3 text-sm font-semibold text-[#195493]">
              <span className="w-6 h-[2px] bg-[#195493]" aria-hidden="true" />
              <span>02. خدماتنا الطبية</span>
            </div>
            <h2
              className="font-display font-bold text-slate-900 leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              أقسام التشخيص الطبي والمخبري المعتمدة
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              نقدم حزمة من خدمات التصوير الطبي والتحاليل المخبرية الأساسية مع قابلية التوسع لإضافة
              تخصصات جديدة فور اعتمادها من إدارة المركز.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="تصفية الخدمات الطبية"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#195493] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleServices.map((service, index) => {
            const accentHex = getAccentHex(service.accentColor);
            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:border-[#195493]/40 transition-colors duration-200"
              >
                {/* Authentic Photography-Pending Architectural Frame (no invented/AI equipment photos) */}
                <div className="relative h-52 medical-blueprint-surface border-b border-slate-200/80 p-6 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-slate-500">
                      {service.order}. {service.categoryLabelAr}
                    </span>
                    <span dir="ltr" className="text-xs font-semibold tracking-wide text-slate-500">
                      {service.subtitleEn}
                    </span>
                  </div>

                  {/* Clean schematic center emblem */}
                  <div className="flex items-center justify-center my-auto">
                    <motion.div
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.2 }}
                      className="w-20 h-20 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-center"
                    >
                      <ServiceIcon
                        iconKey={service.iconKey}
                        className="w-9 h-9"
                      />
                    </motion.div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>مساحة مخصصة للصورة الموثقة للقسم</span>
                    </span>
                    <span
                      className="w-10 h-1 rounded-full"
                      style={{ backgroundColor: accentHex }}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-[#195493] transition-colors">
                      {service.titleAr}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.summaryAr}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {service.highlightsAr.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: accentHex }}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#195493] hover:text-[#0f3561] transition-colors cursor-pointer"
                    >
                      <span>عرض التفاصيل والإرشادات</span>
                      <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        CENTER_INFO.phones.mobiles[0].waDigits,
                        `السلام عليكم، أود الاستفسار عن خدمة ${service.titleAr} (${service.subtitleEn}) في مركز رواد اليمن.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:border-[#689F38] hover:text-[#4e7a28] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>استفسار واتساب</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Future Expandable Specialties Notice */}
        <div className="mt-8 p-6 rounded-xl border border-dashed border-slate-300 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#195493]/8 text-[#195493] flex items-center justify-center shrink-0 mt-0.5">
              <Plus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-slate-900">
                {FUTURE_EXPANSION_NOTE.titleAr}
              </h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {FUTURE_EXPANSION_NOTE.descriptionAr}
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#195493] bg-[#195493]/8 hover:bg-[#195493]/14 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            استفسر عن الخدمات المتاحة
          </a>
        </div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 font-medium mb-1">
                    {selectedService.categoryLabelAr} ·{' '}
                    <span dir="ltr">{selectedService.subtitleEn}</span>
                  </p>
                  <h3 id="service-modal-title" className="font-display font-bold text-xl text-slate-900">
                    {selectedService.titleAr}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="إغلاق نافذة تفاصيل الخدمة"
                  className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {selectedService.detailsAr}
                </p>

                <div className="space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                  <p className="text-xs font-bold text-slate-800">نقاط الرعاية والتنسيق:</p>
                  <ul className="space-y-2">
                    {selectedService.highlightsAr.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#689F38] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={buildWhatsAppUrl(
                      CENTER_INFO.phones.mobiles[0].waDigits,
                      `السلام عليكم، أرغب في الاستفسار عن ${selectedService.titleAr} في مركز رواد اليمن الطبي التشخيصي.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#195493] hover:bg-[#0f3561] text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>تواصل عبر واتساب</span>
                  </a>
                  <a
                    href={buildTelHref(CENTER_INFO.phones.mobiles[0].tel)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-slate-200 hover:border-slate-300 text-slate-800 text-sm font-semibold rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>اتصال مباشر</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
