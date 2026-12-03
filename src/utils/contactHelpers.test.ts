import test from 'node:test';
import assert from 'node:assert/strict';
import { MEDICAL_SERVICES } from '../data/centerData';
import {
  buildTelHref,
  buildWhatsAppUrl,
  filterServicesByCategory,
  formatWhatsAppInquiryText,
  validateInquiryForm,
} from './contactHelpers';

test('filterServicesByCategory returns all or filtered services accurately', () => {
  const all = filterServicesByCategory(MEDICAL_SERVICES, 'all');
  assert.equal(all.length, 4);

  const imaging = filterServicesByCategory(MEDICAL_SERVICES, 'imaging');
  assert.equal(imaging.length, 3);
  assert.ok(imaging.every((item) => item.category === 'imaging'));

  const lab = filterServicesByCategory(MEDICAL_SERVICES, 'laboratory');
  assert.equal(lab.length, 1);
  assert.equal(lab[0].id, 'medical-labs');
});

test('buildTelHref strips spaces and keeps valid dial string', () => {
  assert.equal(buildTelHref('+967 780 501 555'), 'tel:+967780501555');
  assert.equal(buildTelHref('01 501555'), 'tel:01501555');
});

test('buildWhatsAppUrl encodes Arabic message safely', () => {
  assert.equal(buildWhatsAppUrl('+967 780 501 555'), 'https://wa.me/967780501555');
  const withText = buildWhatsAppUrl('967780501555', 'مرحباً مركز رواد اليمن');
  assert.ok(withText.startsWith('https://wa.me/967780501555?text='));
  assert.ok(withText.includes(encodeURIComponent('مرحباً مركز رواد اليمن')));
});

test('validateInquiryForm rejects empty/invalid inputs and accepts valid data', () => {
  const invalid = validateInquiryForm({
    name: '',
    phone: '123',
    serviceInterest: 'mri',
    message: 'مرحبا',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);

  const valid = validateInquiryForm({
    name: 'أحمد محمد',
    phone: '777123456',
    serviceInterest: 'mri',
    message: 'استفسار عن مواعيد فحص الرنين المغناطيسي',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatWhatsAppInquiryText formats Arabic service title cleanly', () => {
  const message = formatWhatsAppInquiryText({
    name: 'سالم علي',
    phone: '780000111',
    serviceInterest: 'ct-scan',
    message: 'ما هي أوقات الدوام اليوم؟',
  });
  assert.ok(message.includes('الأشعة المقطعية'));
  assert.ok(message.includes('سالم علي'));
});
