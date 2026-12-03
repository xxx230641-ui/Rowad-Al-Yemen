import { motion } from 'motion/react';
import { Microscope, Stethoscope, UserCheck, Users } from 'lucide-react';
import { STAFF_DIVISIONS } from '../data/centerData';

const DIVISION_ICONS = [Stethoscope, Users, Microscope, UserCheck];

export function MedicalStaffSection() {
  return (
    <section id="staff" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-sm font-semibold text-[#195493]">
              <span className="w-6 h-[2px] bg-[#195493]" aria-hidden="true" />
              <span>04. الكادر الطبي</span>
            </div>
            <h2
              className="font-display font-bold text-slate-900 leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              منظومة العمل الطبي والفني في المركز
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              يقوم العمل التشخيصي على تكامل الأدوار بين أطباء الأشعة، أخصائيي التصوير، وكوادر
              المختبرات الطبية لضمان تجربة آمنة ومنظمة لكل مراجع.
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
            حرصاً على المصداقية التامة، يتم نشر أسماء وصور الكادر الطبي فقط بعد اعتمادها رسمياً من
            إدارة المركز.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAFF_DIVISIONS.map((division, idx) => {
            const Icon = DIVISION_ICONS[idx % DIVISION_ICONS.length];
            return (
              <motion.article
                key={division.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Refined Placeholder Portrait Frame (No AI-generated or fake staff photos) */}
                  <div className="aspect-[4/3] rounded-lg medical-blueprint-surface border border-slate-200/80 flex flex-col items-center justify-center p-4 text-center">
                    <div className="w-14 h-14 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#195493] mb-2 shadow-xs">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      ملفات الفريق المعتمدة قيد التحديث
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-900">
                    {division.titleAr}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{division.roleSummaryAr}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-1.5">
                  <p className="text-xs text-slate-700 leading-relaxed">{division.scopeAr}</p>
                  <p className="text-[11px] text-slate-400">{division.statusNoteAr}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
