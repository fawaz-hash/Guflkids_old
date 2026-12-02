// إعدادات الموقع العامة — عدّل القيم هنا لتنعكس على كل الصفحات.
// ملاحظة: القيم المعلّمة بـ TODO مؤقتة ويجب استبدالها بالبيانات الحقيقية من الموقع القديم.

export const site = {
  name: 'أطفال الخليج',
  fullName: 'أطفال الخليج ذوي الاحتياجات الخاصة',
  description:
    'منصة عربية متخصصة في شؤون الأطفال ذوي الاحتياجات الخاصة: مقالات وأبحاث وأدلة عملية للأسر والمختصين.',
  url: 'https://www.gulfkids.com',
  email: 'info@gulfkids.com', // TODO: تأكيد البريد الحقيقي
  social: [
    // TODO: إضافة روابط الحسابات الحقيقية
    { name: 'X', href: '#' },
    { name: 'YouTube', href: '#' },
    { name: 'Instagram', href: '#' },
  ],
};

export const nav = [
  { label: 'الرئيسية', href: '/' },
  { label: 'المقالات', href: '/articles/' },
  { label: 'الأقسام', href: '/categories/' },
  { label: 'من نحن', href: '/about/' },
  { label: 'تواصل معنا', href: '/contact/' },
];

// أقسام المحتوى — المفتاح (slug) يُستخدم في الرابط وفي حقل category داخل كل مقال.
// TODO: مطابقة الأقسام مع تصنيفات الموقع القديم.
export const categories = [
  { slug: 'autism', name: 'التوحد', icon: '🧩', desc: 'اضطراب طيف التوحد: التشخيص والتدخل المبكر والدعم الأسري.' },
  { slug: 'learning', name: 'صعوبات التعلم', icon: '📚', desc: 'استراتيجيات تعليمية وتقييم صعوبات القراءة والكتابة والحساب.' },
  { slug: 'adhd', name: 'فرط الحركة وتشتت الانتباه', icon: '⚡', desc: 'فهم اضطراب ADHD وطرق التعامل معه في البيت والمدرسة.' },
  { slug: 'down-syndrome', name: 'متلازمة داون', icon: '💛', desc: 'معلومات ورعاية وتنمية مهارات الأطفال ذوي متلازمة داون.' },
  { slug: 'hearing-visual', name: 'الإعاقة السمعية والبصرية', icon: '👂', desc: 'التواصل والتأهيل والتقنيات المساعدة.' },
  { slug: 'family', name: 'الأسرة والإرشاد', icon: '🏠', desc: 'دعم الوالدين والإخوة وبناء بيئة منزلية داعمة.' },
  { slug: 'inclusion', name: 'الدمج والتعليم', icon: '🏫', desc: 'التعليم الدامج وحقوق الطفل في المدرسة والمجتمع.' },
  { slug: 'research', name: 'أبحاث ودراسات', icon: '🔬', desc: 'أبحاث ورسائل علمية في التربية الخاصة.' },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];
export const categorySlugs = categories.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
