export type ServiceCategory = 'all' | 'imaging' | 'laboratory';

export interface MedicalService {
  id: string;
  order: string;
  titleAr: string;
  subtitleEn: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabelAr: string;
  summaryAr: string;
  detailsAr: string;
  highlightsAr: string[];
  accentColor: 'blue' | 'green' | 'red';
  iconKey: 'mri' | 'ct' | 'xray' | 'lab';
}

export interface TechnologyItem {
  id: string;
  order: string;
  titleAr: string;
  englishCode: string;
  summaryAr: string;
  focusPointsAr: string[];
  accentHex: string;
}

export interface StaffDivision {
  id: string;
  titleAr: string;
  roleSummaryAr: string;
  scopeAr: string;
  statusNoteAr: string;
}

export interface GalleryItem {
  id: string;
  titleAr: string;
  captionAr: string;
  categoryAr: string;
  imageSrc: string | null;
  imageAlt: string;
  aspectClass: string;
  isAuthenticPhoto: boolean;
}

export const CENTER_INFO = {
  nameAr: 'مركز رواد اليمن الطبي التشخيصي',
  shortNameAr: 'مركز رواد اليمن',
  nameEn: 'Rowad Al-Yemen Diagnostic Medical Center',
  heroSubtitleAr: 'نحو تشخيص أدق... ورعاية تثقون بها',
  officialMottoAr: 'خدمات طبية .... برؤية مستقبلية',
  locationAr: 'شارع الحرية، أمام السفارة السعودية، منطقة جولة المالية، صنعاء، اليمن',
  shortLocationAr: 'شارع الحرية — أمام السفارة السعودية، صنعاء',
  coordinates: {
    lat: 15.3348598,
    lng: 44.2053655,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B1%D9%83%D8%B2+%D8%B1%D9%88%D8%A7%D8%AF+%D8%A7%D9%84%D9%8A%D9%85%D9%86+%D8%A7%D9%84%D8%B7%D8%A8%D9%8A+%D8%A7%D9%84%D8%AA%D8%B4%D8%AE%D9%8A%D8%B5%D9%8A+%D8%B5%D9%86%D8%B9%D8%A7%D8%A1',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=15.3348598,44.2053655&hl=ar&z=17&output=embed',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61551026333416',
  instagramUrl: 'https://www.instagram.com/rowad.alyemen',
  rating: {
    score: 4.6,
    maxScore: 5,
    reviewCount: 19,
  },
  phones: {
    mobiles: [
      { display: '+967 780 501 555', tel: '+967780501555', waDigits: '967780501555', labelAr: 'الرقم الموحد الأول' },
      { display: '+967 780 266 696', tel: '+967780266696', waDigits: '967780266696', labelAr: 'الرقم الموحد الثاني' },
    ],
    landlines: [
      { display: '01 501555', tel: '+9671501555', labelAr: 'الهاتف الأرضي 1' },
      { display: '01 266696', tel: '+9671266696', labelAr: 'الهاتف الأرضي 2' },
    ],
  },
  logoSrc: '/assets/rowad-logo.png',
  buildingPhotoSrc: '/assets/photos/rowad-building-clean.jpg',
  coverBannerSrc: '/assets/photos/fb-cover.jpg',
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'الرئيسية', href: '#home' },
  { id: 'about', label: 'من نحن', href: '#about' },
  { id: 'services', label: 'خدماتنا الطبية', href: '#services' },
  { id: 'technology', label: 'الأجهزة والتقنيات', href: '#technology' },
  { id: 'staff', label: 'الكادر الطبي', href: '#staff' },
  { id: 'why-us', label: 'لماذا رواد اليمن', href: '#why-us' },
  { id: 'gallery', label: 'معرض الصور', href: '#gallery' },
  { id: 'location', label: 'موقعنا', href: '#location' },
  { id: 'contact', label: 'اتصل بنا', href: '#contact' },
] as const;

export const MEDICAL_SERVICES: MedicalService[] = [
  {
    id: 'mri',
    order: '01',
    titleAr: 'التصوير بالرنين المغناطيسي',
    subtitleEn: 'MRI',
    category: 'imaging',
    categoryLabelAr: 'التصوير الطبي',
    summaryAr:
      'فحوصات تشخيصية عالية الوضوح للأنسجة الرخوة، الدماغ، العمود الفقري، والمفاصل لدعم التقييم السريري الدقيق.',
    detailsAr:
      'يقدم قسم التصوير بالرنين المغناطيسي بيئة مريحة ومنظمة لإجراء الفحوصات التشخيصية المطلوبة من الأطباء المعالجين، مع الحرص على راحة المريض وسلامته طوال مدة الفحص.',
    highlightsAr: [
      'تصوير الدماغ والجهاز العصبي والعمود الفقري',
      'فحوصات المفاصل والأوتار والإصابات الرياضية',
      'إشراف فني وطبي متخصص قبل الفحص وأثناءه',
    ],
    accentColor: 'blue',
    iconKey: 'mri',
  },
  {
    id: 'ct-scan',
    order: '02',
    titleAr: 'الأشعة المقطعية',
    subtitleEn: 'CT Scan',
    category: 'imaging',
    categoryLabelAr: 'التصوير الطبي',
    summaryAr:
      'تصوير مقطعي محوسب لإظهار التفاصيل التشريحية بدقة وسرعة لمختلف أجهزة الجسم وفق توجيه الطبيب.',
    detailsAr:
      'يساعد التصوير بالأشعة المقطعية على توفير صور مقطعية متعددة الزوايا للأعضاء والأنسجة والعظام، مما يسهل على الطبيب المختص الوصول إلى تقييم تشخيصي واضح وسريع.',
    highlightsAr: [
      'سرعة في إجراء الفحص وتجهيز النتائج التشخيصية',
      'تغطية فحوصات الرأس والصدر والبطن والعظام',
      'التزام صارم بإجراءات السلامة الإشعاعية المعتمدة',
    ],
    accentColor: 'green',
    iconKey: 'ct',
  },
  {
    id: 'x-ray',
    order: '03',
    titleAr: 'الأشعة السينية',
    subtitleEn: 'X-Ray',
    category: 'imaging',
    categoryLabelAr: 'التصوير الطبي',
    summaryAr:
      'تصوير شعاعي رقمي سريع وآمن لتقييم العظام والمفاصل والصدر بمختلف الوضعيات التشخيصية.',
    detailsAr:
      'يوفر قسم الأشعة السينية فحوصات رقمية مباشرة وسريعة لمختلف الحالات الروتينية والطارئة، مع حفظ الصور بدقة عالية لتسهيل مراجعتها من قبل الطبيب.',
    highlightsAr: [
      'تصوير فوري للكسور والمفاصل والعمود الفقري',
      'فحوصات الصدر الروتينية والتشخيصية',
      'إجراءات سريعة تقلل زمن انتظار المراجع',
    ],
    accentColor: 'blue',
    iconKey: 'xray',
  },
  {
    id: 'medical-labs',
    order: '04',
    titleAr: 'المختبرات الطبية',
    subtitleEn: 'Medical Laboratories',
    category: 'laboratory',
    categoryLabelAr: 'التحاليل المخبرية',
    summaryAr:
      'منظومة تحاليل مخبرية متكاملة لسحب العينات وفحص المؤشرات الحيوية تحت إشراف كوادر مخبرية مؤهلة.',
    detailsAr:
      'تستقبل المختبرات الطبية المراجعين لإجراء الفحوصات المخبرية الدورية والتشخيصية ضمن مسار عمل منظم يراعي الدقة في جمع العينات، سلامة التداول، ووضوح التقارير.',
    highlightsAr: [
      'غرفة مخصصة لسحب العينات براحة وخصوصية تامة',
      'فحوصات الدم والكيمياء الحيوية والمؤشرات الأساسية',
      'إجراءات ضبط جودة داخلية لنتائج موثوقة وواضحة',
    ],
    accentColor: 'red',
    iconKey: 'lab',
  },
];

export const FUTURE_EXPANSION_NOTE = {
  titleAr: 'أقسام وتخصصات قيد التحديث والتوسعة',
  descriptionAr:
    'يعمل المركز بشكل مستمر على تحديث قائمة خدماته التخصصية والعيادات الاستشارية، وسيتم نشر كافة التفاصيل والخدمات الإضافية فور اعتمادها رسمياً من إدارة المركز.',
};

export const TECHNOLOGY_ITEMS: TechnologyItem[] = [
  {
    id: 'tech-mri',
    order: '01',
    titleAr: 'منظومة الرنين المغناطيسي',
    englishCode: 'MRI System',
    summaryAr:
      'تصوير مقطعي غير إشعاعي يعتمد على المجال المغناطيسي لإبراز تفاصيل الأنسجة الرخوة والمفاصل والجهاز العصبي.',
    focusPointsAr: [
      'فحص خالٍ من الأشعة المؤينة',
      'وضوح تفصيلي للأربطة والأعصاب والغضاريف',
      'تهيئة هادئة ومريحة للمريض أثناء الفحص',
    ],
    accentHex: '#195493',
  },
  {
    id: 'tech-ct',
    order: '02',
    titleAr: 'وحدة الأشعة المقطعية المحوسبة',
    englishCode: 'CT Scanner',
    summaryAr:
      'تقنية تصوير مقطعي سريعة تتيح معاينة البنية الداخلية للأعضاء والأوعية والعظام عبر مقاطع متتابعة دقيقة.',
    focusPointsAr: [
      'سرعة عالية في التقاط المقاطع التشخيصية',
      'دعم الفحوصات التشخيصية الدقيقة ومتعددة المستويات',
      'مراجعة إشعاعية منظمة لكل حالة',
    ],
    accentHex: '#689F38',
  },
  {
    id: 'tech-xray',
    order: '03',
    titleAr: 'نظام الأشعة السينية الرقمية',
    englishCode: 'Digital X-Ray',
    summaryAr:
      'تصوير رقمي مباشر يختصر وقت الفحص ويوفر صوراً واضحة قابلة للأرشفة والمراجعة الطبية السريعة.',
    focusPointsAr: [
      'إظهار رقمي فوري للصورة الشعاعية',
      'مرونة في تصوير مختلف الوضعيات السريرية',
      'تجهيز ملفات التصوير بوضوح للطبيب المعالج',
    ],
    accentHex: '#195493',
  },
  {
    id: 'tech-lab',
    order: '04',
    titleAr: 'بيئة المختبرات الطبية المتكاملة',
    englishCode: 'Clinical Diagnostics',
    summaryAr:
      'تجهيزات مخبرية مصممة لمعالجة العينات وفق خطوات قياسية تضمن الدقة والنظافة وسلامة البيانات.',
    focusPointsAr: [
      'ترميز وتتبع منظم للعينات منذ لحظة السحب',
      'بيئة عمل معقمة ومفصولة وظيفياً',
      'إصدار تقارير مخبرية واضحة وسهلة القراءة',
    ],
    accentHex: '#C82027',
  },
];

export const STAFF_DIVISIONS: StaffDivision[] = [
  {
    id: 'radiology-consultants',
    titleAr: 'أطباء الأشعة التشخيصية',
    roleSummaryAr: 'الإشراف الطبي على بروتوكولات التصوير وقراءة الفحوصات وإعداد التقارير التشخيصية.',
    scopeAr: 'تقييم صور الرنين المغناطيسي والأشعة المقطعية والسينية بالتنسيق مع الطبيب المعالج.',
    statusNoteAr: 'سيتم إدراج الأسماء والملفات المعتمدة للأطباء فور اعتمادها رسمياً من إدارة المركز.',
  },
  {
    id: 'imaging-specialists',
    titleAr: 'أخصائيو وفنيو التصوير الطبي',
    roleSummaryAr: 'تشغيل وحدات التصوير ومرافقة المريض لضمان راحة وأمان الفحص في كل خطوة.',
    scopeAr: 'شرح خطوات الفحص للمراجع ومراعاة معايير السلامة الإشعاعية والمغناطيسية.',
    statusNoteAr: 'فريق تقني متواجد خلال ساعات العمل لخدمة المراجعين.',
  },
  {
    id: 'lab-specialists',
    titleAr: 'أخصائيو وفنيو المختبرات الطبية',
    roleSummaryAr: 'سحب العينات وإجراء التحاليل المخبرية وفق إجراءات الجودة والسلامة الحيوية.',
    scopeAr: 'متابعة دقة النتائج ومراجعتها قبل تسليم التقرير النهائي للمراجع.',
    statusNoteAr: 'إشراف مهني متكامل في قسم المختبر.',
  },
  {
    id: 'patient-care',
    titleAr: 'فريق الاستقبال وتنسيق المراجعين',
    roleSummaryAr: 'توجيه المرضى والمراجعين منذ الوصول وتوضيح مسار الفحص والاستفسارات الهاتفية.',
    scopeAr: 'الرد المباشر عبر الأرقام الأرضية والجوال وخدمة الواتساب.',
    statusNoteAr: 'خدمة متواصلة لتسهيل إجراءات المراجعة.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'accuracy',
    order: '01',
    titleAr: 'منهجية تشخيصية دقيقة',
    descriptionAr:
      'الجمع بين خدمات التصوير الطبي المتقدمة والمختبرات الطبية تحت سقف واحد لتقديم صورة سريرية متكاملة.',
    accent: 'blue' as const,
  },
  {
    id: 'location',
    order: '02',
    titleAr: 'موقع حيوي يسهل الوصول إليه',
    descriptionAr:
      'في قلب العاصمة صنعاء — شارع الحرية، أمام السفارة السعودية، منطقة جولة المالية، مع سهولة الحركة والوصول.',
    accent: 'green' as const,
  },
  {
    id: 'communication',
    order: '03',
    titleAr: 'تواصل مباشر وسريع',
    descriptionAr:
      'قنوات اتصال متعددة تشمل أرقام الجوال والواتساب والهواتف الأرضية للرد الفوري على استفسارات المراجعين.',
    accent: 'blue' as const,
  },
  {
    id: 'trust',
    order: '04',
    titleAr: 'ثقة المرضى وتقييمهم الإيجابي',
    descriptionAr:
      'تقييم 4.6 من 5 على خرائط جوجل يعكس التزام المركز باحترام وقت المراجع وجودة الخدمة والرعاية الإنسانية.',
    accent: 'red' as const,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'building-exterior',
    titleAr: 'الواجهة الرئيسية لمركز رواد اليمن الطبي التشخيصي',
    captionAr: 'صورة حقيقية لمبنى المركز في شارع الحرية — أمام السفارة السعودية، جولة المالية، صنعاء.',
    categoryAr: 'المبنى الرئيسي',
    imageSrc: '/assets/photos/rowad-building-clean.jpg',
    imageAlt: 'الواجهة الخارجية لمبنى مركز رواد اليمن الطبي التشخيصي في صنعاء',
    aspectClass: 'md:col-span-2 md:row-span-2',
    isAuthenticPhoto: true,
  },
  {
    id: 'official-banner',
    titleAr: 'الهوية الرسمية لمركز رواد اليمن',
    captionAr: 'الشعار والهوية البصرية المعتمدة للمركز — خدمات طبية برؤية مستقبلية.',
    categoryAr: 'الهوية المعتمدة',
    imageSrc: '/assets/photos/fb-cover.jpg',
    imageAlt: 'اللوحة التعريفية الرسمية لمركز رواد اليمن الطبي التشخيصي',
    aspectClass: 'md:col-span-1',
    isAuthenticPhoto: true,
  },
  {
    id: 'reception-slot',
    titleAr: 'صالة الاستقبال وانتظار المراجعين',
    captionAr: 'مساحة مخصصة لاستقبال المراجعين — سيتم إضافة الصور الفوتوغرافية الموثقة فور تزويدها من المركز.',
    categoryAr: 'المرافق الداخلية',
    imageSrc: null,
    imageAlt: 'مساحة مخصصة لصورة صالة الاستقبال المعتمدة',
    aspectClass: 'md:col-span-1',
    isAuthenticPhoto: false,
  },
  {
    id: 'mri-ct-suite',
    titleAr: 'وحدات الرنين المغناطيسي والأشعة المقطعية',
    captionAr: 'غرف التصوير الطبي — بانتظار اعتماد الصور الفوتوغرافية الحقيقية من داخل الأقسام.',
    categoryAr: 'الأجهزة الطبية',
    imageSrc: null,
    imageAlt: 'مساحة مخصصة لصورة أجهزة التصوير الطبي المعتمدة',
    aspectClass: 'md:col-span-1',
    isAuthenticPhoto: false,
  },
  {
    id: 'lab-suite',
    titleAr: 'قسم المختبرات الطبية وسحب العينات',
    captionAr: 'مرافق المختبر — سيتم إرفاق الصور الحقيقية للمختبر فور اعتمادها من إدارة المركز.',
    categoryAr: 'المختبرات',
    imageSrc: null,
    imageAlt: 'مساحة مخصصة لصورة قسم المختبرات الطبية المعتمدة',
    aspectClass: 'md:col-span-1',
    isAuthenticPhoto: false,
  },
];
