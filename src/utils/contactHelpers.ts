import { MEDICAL_SERVICES, type MedicalService, type ServiceCategory } from '../data/centerData';

export interface InquiryFormInput {
  name: string;
  phone: string;
  serviceInterest: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function filterServicesByCategory(
  services: MedicalService[],
  category: ServiceCategory,
): MedicalService[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function buildTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function buildWhatsAppUrl(waDigits: string, prefilledMessage?: string): string {
  const cleanDigits = waDigits.replace(/\D/g, '');
  if (!prefilledMessage || !prefilledMessage.trim()) {
    return `https://wa.me/${cleanDigits}`;
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(prefilledMessage.trim())}`;
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'يرجى إدخال الاسم الكريم (حرفان على الأقل).';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (!digitsOnly || digitsOnly.length < 7) {
    errors.phone = 'يرجى إدخال رقم هاتف صحيح للتواصل.';
  }

  if (!input.message.trim() || input.message.trim().length < 5) {
    errors.message = 'يرجى كتابة تفاصيل استفسارك باختصار.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatWhatsAppInquiryText(input: InquiryFormInput): string {
  const selectedService =
    MEDICAL_SERVICES.find((s) => s.id === input.serviceInterest)?.titleAr ??
    input.serviceInterest.trim();

  const lines = [
    'السلام عليكم، أتواصل مع مركز رواد اليمن الطبي التشخيصي:',
    `الاسم: ${input.name.trim()}`,
    `رقم الهاتف: ${input.phone.trim()}`,
  ];

  if (selectedService) {
    lines.push(`الخدمة المطلوبة: ${selectedService}`);
  }

  lines.push(`الاستفسار: ${input.message.trim()}`);
  return lines.join('\n');
}
