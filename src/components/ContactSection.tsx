import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CENTER_INFO, MEDICAL_SERVICES } from '../data/centerData';
import {
  buildTelHref,
  buildWhatsAppUrl,
  formatWhatsAppInquiryText,
  validateInquiryForm,
  type InquiryFormInput,
} from '../utils/contactHelpers';

export function ContactSection() {
  const [formState, setFormState] = useState<InquiryFormInput>({
    name: '',
    phone: '',
    serviceInterest: MEDICAL_SERVICES[0].id,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedWhatsAppUrl(null);
      return;
    }

    setErrors({});
    const messageText = formatWhatsAppInquiryText(formState);
    const waUrl = buildWhatsAppUrl(CENTER_INFO.phones.mobiles[0].waDigits, messageText);
    setPreparedWhatsAppUrl(waUrl);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="flex items-center gap-3 text-sm font-semibold text-[#195493]">
            <span className="w-6 h-[2px] bg-[#195493]" aria-hidden="true" />
            <span>08. اتصل بنا</span>
          </div>
          <h2
            className="font-display font-bold text-slate-900 leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            قنوات التواصل المباشر مع المركز
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            يسعد فريق الاستقبال بالرد على استفساراتكم حول الفحوصات المتوفرة ومواعيد العمل عبر
            الاتصال الهاتفي أو رسائل الواتساب.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct Contact Channels Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Mobile & WhatsApp Channels */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-slate-900">
                أرقام الجوال والتواصل عبر واتساب
              </h3>

              <div className="space-y-3">
                {CENTER_INFO.phones.mobiles.map((mobile) => (
                  <div
                    key={mobile.tel}
                    className="p-5 rounded-xl bg-slate-50/70 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-xs text-slate-500 block mb-0.5">{mobile.labelAr}</span>
                      <span
                        dir="ltr"
                        className="font-display font-bold text-lg text-slate-900 tabular-nums"
                      >
                        {mobile.display}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={buildTelHref(mobile.tel)}
                        aria-label={`اتصال هاتفي على ${mobile.display}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#195493] hover:bg-[#0f3561] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>اتصال</span>
                      </a>

                      <a
                        href={buildWhatsAppUrl(
                          mobile.waDigits,
                          'السلام عليكم، أود الاستفسار من مركز رواد اليمن الطبي التشخيصي.',
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`مراسلة واتساب على ${mobile.display}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#689F38] hover:bg-[#55842c] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>واتساب</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Landlines & Directions */}
            <div className="pt-6 border-t border-slate-200 space-y-4">
              <h3 className="font-display font-bold text-lg text-slate-900">
                الهواتف الأرضية والموقع الجغرافي
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CENTER_INFO.phones.landlines.map((line) => (
                  <a
                    key={line.tel}
                    href={buildTelHref(line.tel)}
                    className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 hover:border-[#195493] transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div>
                      <span className="text-xs text-slate-500 block">{line.labelAr}</span>
                      <span
                        dir="ltr"
                        className="font-display font-bold text-base text-slate-900 tabular-nums"
                      >
                        {line.display}
                      </span>
                    </div>
                    <PhoneCall
                      className="w-4 h-4 text-slate-400 group-hover:text-[#195493] transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>

              <a
                href={CENTER_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-xl bg-slate-50/70 border border-slate-200 hover:border-[#C82027]/50 transition-colors flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-[#C82027]/10 text-[#C82027] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-xs text-slate-500 block">الاتجاهات على الخريطة</span>
                    <span className="text-sm font-semibold text-slate-900">
                      {CENTER_INFO.shortLocationAr}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#195493] whitespace-nowrap">
                  فتح الخريطة
                </span>
              </a>
            </div>
          </motion.div>

          {/* Direct WhatsApp Inquiry Composer (not a booking system) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                أرسل استفسارك مباشرة عبر واتساب
              </h3>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                اكتب استفسارك وسنقوم بتجهيز رسالة منسقة لإرسالها مباشرة إلى فريق الاستقبال عبر
                واتساب دون الحاجة إلى أي تسجيل مسبق.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="inquiry-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    الاسم الكريم
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => {
                      setFormState((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="مثال: عبدالله محمد"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-4 py-3 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#195493]/25 ${
                      errors.name ? 'border-[#C82027]' : 'border-slate-300 focus:border-[#195493]'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#C82027]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      رقم الهاتف للتواصل
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      dir="ltr"
                      value={formState.phone}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="780 000 000"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-4 py-3 rounded-lg border text-sm text-slate-900 bg-white text-right focus:outline-none focus:ring-2 focus:ring-[#195493]/25 ${
                        errors.phone ? 'border-[#C82027]' : 'border-slate-300 focus:border-[#195493]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#C82027]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inquiry-service" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      القسم المعني بالاستفسار
                    </label>
                    <select
                      id="inquiry-service"
                      value={formState.serviceInterest}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, serviceInterest: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#195493] focus:ring-2 focus:ring-[#195493]/25"
                    >
                      {MEDICAL_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.titleAr}
                        </option>
                      ))}
                      <option value="استفسار عام">استفسار عام</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-message" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    تفاصيل الاستفسار
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => {
                      setFormState((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="اكتب استفسارك حول الفحص المطلوب أو أوقات الدوام..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#195493]/25 ${
                      errors.message ? 'border-[#C82027]' : 'border-slate-300 focus:border-[#195493]'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#C82027]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#195493] hover:bg-[#0f3561] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>تجهيز رسالة الاستفسار</span>
                </button>
              </form>

              {preparedWhatsAppUrl && (
                <div
                  role="status"
                  className="mt-5 p-4 rounded-xl bg-[#689F38]/10 border border-[#689F38]/30 space-y-3"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <CheckCircle2 className="w-5 h-5 text-[#689F38]" aria-hidden="true" />
                    <span>تم تجهيز رسالتك بنجاح! اضغط أدناه لفتح المحادثة في واتساب:</span>
                  </div>
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#689F38] hover:bg-[#55842c] text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>إرسال الآن عبر واتساب</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
