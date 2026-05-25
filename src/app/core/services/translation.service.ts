import { Injectable, signal, computed, effect } from '@angular/core';

export type Lang = 'ar' | 'en';

// ── Arabic dictionary ─────────────────────────────────────────────────────
const AR = {
  nav: {
    brand: 'يُسر', brandFull: 'يُسر للسياحة',
    destinations: 'الوجهات', whyYusr: 'لماذا يُسر', contact: 'تواصل معنا',
    cta: 'احجز استشارة', langToggle: 'English',
  },
  hero: {
    eyebrow: 'يُسر للسياحة',
    tagline: 'رحلتك... بكل يُسر',
    subtitle: 'نُصمّم لك تجارب سفر فاخرة ومختارة بعناية، تتجاوز التوقعات وترتقي بكل لحظة.',
    exploreCta: 'استكشف الوجهات',
    contactCta: 'تواصل معنا',
  },
  destinations: {
    sectionLabel: 'وجهاتنا', title: 'وجهات مختارة بعناية',
    subtitle: 'من جزر المحيط الهندي إلى قلب أوروبا — كل برنامج مصمّم حصرياً لك',
    discoverLink: 'اكتشف البرنامج',
    items: [
      { name: 'بالي', region: 'إندونيسيا', description: 'أسرار الجزيرة الإلهية — حقول الأرز المتدرجة والمعابد العريقة والراحة التي تبحث عنها.' },
      { name: 'تايلاند', region: 'جنوب شرق آسيا', description: 'تناغم بين الفخامة الحديثة والتراث العريق — شواطئ فيروزية ومعابد ذهبية ومطبخ أسطوري.' },
      { name: 'أوروبا', region: 'القارة العجوز', description: 'جولة حصرية في قلب الحضارة — تاريخ راسخ وفن رفيع وتجارب لن تُنسى.' },
    ],
  },
  features: {
    sectionLabel: 'لماذا يُسر', title: 'تجربة سفر تختلف عن كل ما عرفته',
    subtitle: 'لأن السفر الحقيقي يبدأ حين تكون كل تفصيلة في مكانها',
    stats: [
      { label: 'رحلة مكتملة' },
      { label: 'رضا العملاء' },
      { label: 'سنة من الخبرة' },
    ],
    items: [
      { icon: 'compass', title: 'برامج مختارة بعناية', desc: 'كل رحلة مصمّمة لتعكس ذوقك الرفيع، لا كبرنامج سياحي جاهز.' },
      { icon: 'star',    title: 'خدمة متميّزة',         desc: 'فريق متخصص مخصص لك في كل خطوة من التخطيط حتى العودة.' },
      { icon: 'diamond', title: 'وجهات حصرية',         desc: 'نأخذك إلى أماكن لا تجدها في الكتالوجات السياحية التقليدية.' },
      { icon: 'support', title: 'دعم على مدار الساعة', desc: 'نحن معك قبل الرحلة وأثناءها وبعدها، لأنك لا يجب أن تقلق.' },
    ],
  },
  quote: {
    text: 'السفر الفاخر لا يُقاس بالأسعار، بل بالذكريات التي تبقى مدى الحياة.',
    author: 'فريق يُسر للسياحة',
  },
  contact: {
    sectionLabel: 'تواصل معنا', title: 'ابدأ رحلتك المثالية',
    subtitle: 'أخبرنا عن رحلة أحلامك ونحن نتولى كل التفاصيل',
    namePlaceholder: 'الاسم الكامل', emailPlaceholder: 'البريد الإلكتروني',
    messagePlaceholder: 'حدثنا عن رحلة أحلامك...',
    submit: 'أرسل استفساري', success: 'شكراً! سنتواصل معك قريباً.',
    trust: ['بالي · تايلاند · أوروبا', 'استجابة خلال ٢٤ ساعة', 'استشارة مجانية'],
  },
  footer: {
    brand: 'يُسر للسياحة', tagline: 'رحلتك... بكل يُسر',
    copyright: '© 2024 يُسر للسياحة. جميع الحقوق محفوظة.',
    credit: 'مصمّم بعناية ليعكس روح يُسر',
    links: [
      { label: 'الوجهات', href: '#destinations' },
      { label: 'لماذا يُسر', href: '#features' },
      { label: 'تواصل معنا', href: '#contact' },
    ],
  },
} as const;

// ── English dictionary ────────────────────────────────────────────────────
const EN = {
  nav: {
    brand: 'YUSR', brandFull: 'YUSR Travel',
    destinations: 'Destinations', whyYusr: 'Why Yusr', contact: 'Contact',
    cta: 'Book a Consultation', langToggle: 'العربية',
  },
  hero: {
    eyebrow: 'YUSR Travel',
    tagline: 'Your Journey, Effortlessly.',
    subtitle: 'We design hand-picked luxury travel experiences that surpass expectations and elevate every single moment.',
    exploreCta: 'Explore Destinations',
    contactCta: 'Contact Us',
  },
  destinations: {
    sectionLabel: 'Destinations', title: 'Carefully Curated Destinations',
    subtitle: 'From the Indian Ocean islands to the heart of Europe — each programme crafted exclusively for you',
    discoverLink: 'Discover the Program',
    items: [
      { name: 'Bali', region: 'Indonesia', description: 'The secrets of the Island of the Gods — terraced rice fields, ancient temples, and unmatched serenity.' },
      { name: 'Thailand', region: 'Southeast Asia', description: 'Where modern luxury meets ancient heritage — turquoise shores, gilded temples, and legendary cuisine.' },
      { name: 'Europe', region: 'The Old Continent', description: 'An exclusive journey through the heart of civilisation — rich history, fine art, and memories that endure.' },
    ],
  },
  features: {
    sectionLabel: 'Why Yusr', title: 'A Travel Experience Unlike Anything You\'ve Known',
    subtitle: 'Because genuine travel begins when every detail is exactly where it should be',
    stats: [
      { label: 'Journeys Completed' },
      { label: 'Client Satisfaction' },
      { label: 'Years of Expertise' },
    ],
    items: [
      { icon: 'compass', title: 'Carefully Curated Programs', desc: 'Every itinerary crafted to reflect your refined taste — not a pre-packaged tour.' },
      { icon: 'star',    title: 'Premium Service',             desc: 'A dedicated professional team at your side at every step, from planning to return.' },
      { icon: 'diamond', title: 'Exclusive Destinations',      desc: 'Access to places no conventional travel catalogue can offer.' },
      { icon: 'support', title: '24/7 Trip Support',          desc: 'We\'re with you before, during, and after your journey — so you never have to worry.' },
    ],
  },
  quote: {
    text: 'Luxury travel is not measured by price, but by the memories that last a lifetime.',
    author: 'The Yusr Travel Team',
  },
  contact: {
    sectionLabel: 'Contact', title: 'Begin Your Perfect Journey',
    subtitle: 'Tell us about your dream trip and we\'ll take care of every detail',
    namePlaceholder: 'Full Name', emailPlaceholder: 'Email Address',
    messagePlaceholder: 'Tell us about your dream journey…',
    submit: 'Send Enquiry', success: 'Thank you! We\'ll be in touch shortly.',
    trust: ['Bali · Thailand · Europe', 'Response within 24 hours', 'Free consultation'],
  },
  footer: {
    brand: 'YUSR Travel', tagline: 'Your Journey, Effortlessly.',
    copyright: '© 2024 YUSR Travel. All rights reserved.',
    credit: 'Crafted to reflect the spirit of Yusr',
    links: [
      { label: 'Destinations', href: '#destinations' },
      { label: 'Why Yusr',    href: '#features' },
      { label: 'Contact',     href: '#contact' },
    ],
  },
} as const;

export type Translations = typeof AR | typeof EN;

// ── Service ───────────────────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class TranslationService {
  readonly lang  = signal<Lang>('ar');
  readonly t     = computed<Translations>(() => this.lang() === 'ar' ? AR : EN);
  readonly dir   = computed<'rtl' | 'ltr'>(() => this.lang() === 'ar' ? 'rtl' : 'ltr');
  readonly isRtl = computed(() => this.dir() === 'rtl');

  constructor() {
    // Keep <html> dir + lang in sync so CSS [dir="rtl"] selectors work
    effect(() => {
      document.documentElement.dir  = this.dir();
      document.documentElement.lang = this.lang();
    });
  }

  toggle(): void {
    this.lang.update(l => l === 'ar' ? 'en' : 'ar');
  }
}
