import { I } from "../components/Icon";

// Victoria Game Data Constants
export const FACTIONS = {
  landlords: {
    id: 'landlords',
    name: 'اربابان',
    description: 'اشراف فئودال',
    icon: I('landowners'),
    color: '#56478b',
    initialInfluence: 24.56,
  },
  devout: {
    id: 'devout',
    name: 'مذهبیون',
    description: 'نهاد روحانیان',
    icon: I('devout'),
    color: '#20b290',
    initialInfluence: 25.79,
  },
  military: {
    id: 'military',
    name: 'نظامیان',
    description: 'نیروهای مسلح',
    icon: I('armed_forces'),
    color: '#8b7713',
    initialInfluence: 17.94,
  },
  capitalists: {
    id: 'capitalists',
    name: 'سرمایه‌داران',
    description: 'بورژوازی تاجران',
    icon: I('industrialists'),
    color: '#FF8C00',
    initialInfluence: 13.05,
  },
  intellectuals: {
    id: 'intellectuals',
    name: 'روشنفکران',
    description: 'تحصیل‌کردگان اصلاح‌طلب',
    icon: I('intelligensia'),
    color: '#FFD700',
    initialInfluence: 9.31,
  },
  workers: {
    id: 'workers',
    name: 'اتحادیه کارگران',
    description: 'جنبش کارگری',
    icon: I('trade_unions'),
    color: '#DC143C',
    initialInfluence: 9.35,
  },
};

export const STANCES = {
  defensive: {
    id: 'defensive',
    name: 'دفاعی',
    icon: '🛡️',
    description: 'محافظت از خود',
    selfEffect: 'اقدامات شما عادی می‌ماند و مقابل تضعیف/تقویت مصون است',
    targetEffect: 'تضعیف/تقویت روی هدف خنثی می‌شود (مگر با همکاری نرم شوید)',
    color: '#4B5563',
  },
  cooperative: {
    id: 'cooperative',
    name: 'همکاری',
    icon: '🤝',
    description: 'کمک به دیگران',
    selfEffect: 'بدون تغییر بر خود',
    targetEffect: 'اقدامات هدف ۱ سطح تقویت می‌شود (همکاری متقابل = ۲ سطح)',
    color: '#059669',
  },
  aggressive: {
    id: 'aggressive',
    name: 'تهاجمی',
    icon: '⚔️',
    description: 'حمله به رقبا',
    selfEffect: 'اقدامات شما ۱ سطح تقویت می‌شود',
    targetEffect: 'اقدامات هدف ۱ سطح تضعیف می‌شود',
    color: '#DC2626',
  },
};

export const ACTION_TYPES = {
  build: {
    id: 'build',
    name: 'ساخت',
    icon: '🏗️',
    description: 'بهبود زیرساخت‌ها و ظرفیت',
  },
  pressure: {
    id: 'pressure',
    name: 'فشار',
    icon: '⚡',
    description: 'اعمال فشار بر رقبا',
  },
  influence: {
    id: 'influence',
    name: 'نفوذ',
    icon: '🎯',
    description: 'افزایش گرایش طبقات',
  },
};

export const ACTIONS_BY_FACTION = {
  landlords: {
    build: {
      type: 'build',
      name: 'توسعه تُیول‌داری',
      icon: '🌾',
      effects: [
        'قدرت سیاسی سرانه اشراف +۵',
        'کشاورزان +۲۵,۰۰۰ نفر',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'ترویج بُنِه‌کاری',
      icon: '🚜',
      effects: [
        'قدرت سیاسی سرانه کشاورزان +۲',
        'کارگران +۵۰,۰۰۰ نفر',
      ],
    },
    influence: {
      type: 'influence',
      name: 'ضیافت اعیانی',
      icon: '🍽️',
      effects: [
        'گرایش اشراف به اربابان +۴',
        'گرایش کشاورزان به اربابان +۵',
      ],
    },
  },
  devout: {
    build: {
      type: 'build',
      name: 'ساخت اوقاف',
      icon: '🕌',
      effects: [
        'قدرت سیاسی سرانه روحانیان +۳',
        'تاجران +۲,۰۰۰ نفر',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'فتوای جهاد',
      icon: '📜',
      effects: [
        'روحانیان +۲,۰۰۰ نفر',
        'گرایش سربازان به مذهبیون +۵',
      ],
    },
    influence: {
      type: 'influence',
      name: 'منبر و تعزیه',
      icon: '🎭',
      effects: [
        'گرایش روحانیان به مذهبیون +۵',
        'سربازان +۵,۰۰۰ نفر',
      ],
    },
  },
  military: {
    build: {
      type: 'build',
      name: 'گشت صحرایی',
      icon: '🐎',
      effects: [
        'قدرت سیاسی سرانه سربازان +۳',
        'کشاورزان +۲۵,۰۰۰ نفر',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'سربازگیری',
      icon: '🎖️',
      effects: [
        'سربازان +۱۵,۰۰۰ نفر',
        'گرایش سربازان به نظامیان +۱۰',
      ],
    },
    influence: {
      type: 'influence',
      name: 'جنگ با کفار',
      icon: '⚔️',
      effects: [
        'قدرت سیاسی سرانه روحانیان +۲',
        'گرایش اشراف به نظامیان +۲',
      ],
    },
  },
  capitalists: {
    build: {
      type: 'build',
      name: 'احداث دارالصنعه',
      icon: '🏭',
      effects: [
        'قدرت سیاسی سرانه تاجران +۶',
        'کارگران +۵۰,۰۰۰ نفر',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'شراکت سهامی',
      icon: '💼',
      effects: [
        'تاجران +۴,۰۰۰ نفر',
        'کارمندان +۴,۰۰۰ نفر',
      ],
    },
    influence: {
      type: 'influence',
      name: 'گسترش اتحادیه',
      icon: '🤝',
      effects: [
        'گرایش تاجران به بازاریان +۱۰',
        'گرایش کارمندان به بازاریان +۵',
      ],
    },
  },
  intellectuals: {
    build: {
      type: 'build',
      name: 'تاسیس دارالفنون',
      icon: '🎓',
      effects: [
        'قدرت سیاسی سرانه کارمندان +۲۰',
        'قدرت سیاسی سرانه اشراف +۵',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'نشر مطبوعات',
      icon: '📰',
      effects: [
        'کارمندان +۶,۰۰۰ نفر',
        'قدرت سیاسی سرانه تاجران +۶',
      ],
    },
    influence: {
      type: 'influence',
      name: 'نگارش مانیفست',
      icon: '📜',
      effects: [
        'قدرت سیاسی سرانه کارگران +۱.۵',
        'گرایش کارمندان به روشنفکران +۱۰',
        'گرایش تاجران به روشنفکران +۵',
      ],
    },
  },
  workers: {
    build: {
      type: 'build',
      name: 'انجمن صنفی',
      icon: '🏘️',
      effects: [
        'قدرت سیاسی سرانه کارگران +۱',
        'قدرت سیاسی سرانه کشاورزان +۲',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'خطبه عدالت',
      icon: '✊',
      effects: [
        'گرایش کشاورزان به زحمتکشان +۱۰',
        'روحانیان +۲,۰۰۰ نفر',
      ],
    },
    influence: {
      type: 'influence',
      name: 'توزیع اسلحه',
      icon: '🔫',
      effects: [
        'گرایش کارگران به زحمتکشان +۲۰',
        'قدرت سیاسی سرانه سربازان +۲',
      ],
    },
  },
};

export const SPECIAL_ACTIONS = {
  military: {
    id: 'military_coup',
    name: 'کودتای نظامی',
    icon: '🪖',
    description: 'قدرت سیاسی سرانه سربازان +۳۰',
    conditions: [
      'حداقل ۳ جناح دیگر تهاجمی باشند',
    ],
  },
  intellectuals: {
    id: 'constitutional_revolution',
    name: 'انقلاب مشروطه',
    icon: '📜',
    description: 'گرایش همه اقشار به روشنفکران +۵',
    conditions: [
      'شما و حداقل ۲ جناح دیگر همکاری داشته باشید',
    ],
  },
  workers: {
    id: 'general_strike',
    name: 'اعتصاب عمومی',
    icon: '✊',
    description: 'قدرت سیاسی سرانه کارگران +۱۰',
    conditions: [
      'فقط شما تهاجمی باشید',
    ],
  },
  devout: {
    id: 'issue_fatwa',
    name: 'صدور فتوا',
    icon: '📿',
    description: 'گرایش همه اقشار به مذهبیون +۵',
    conditions: [
      'حداقل ۳ جناح دیگر دفاعی باشند',
    ],
  },
  landlords: {
    id: 'coronation_ceremony',
    name: 'جشن تاج‌گذاری',
    icon: '👑',
    description: 'جمعیت اشراف +۲۰,۰۰۰ نفر',
    conditions: [
      'هیچ کس تهاجمی به شما نباشد',
    ],
  },
  capitalists: {
    id: 'privatization',
    name: 'خصوصی‌سازی',
    icon: '💰',
    description: 'جمعیت تاجران +۳۰,۰۰۰ نفر',
    conditions: [
      'حداقل ۲ جناح با شما همکاری کنند',
    ],
  },
};

export const CLASSES = {
  nobles: {
    id: 'nobles',
    name: 'اشراف',
    icon: I('aristocrats'),
    initialPopulation: 120000,
    initialPerCapita: 300,
  },
  clergy: {
    id: 'clergy',
    name: 'روحانیان',
    icon: I('clergymen'),
    initialPopulation: 120000,
    initialPerCapita: 180,
  },
  merchants: {
    id: 'merchants',
    name: 'تاجران',
    icon: I('capitalists'),
    initialPopulation: 60000,
    initialPerCapita: 150,
  },
  bureaucrats: {
    id: 'bureaucrats',
    name: 'کارمندان',
    icon: I('bureaucrats'),
    initialPopulation: 30000,
    initialPerCapita: 120,
  },
  farmers: {
    id: 'farmers',
    name: 'کشاورزان',
    icon: I('farmers'),
    initialPopulation: 600000,
    initialPerCapita: 12,
  },
  soldiers: {
    id: 'soldiers',
    name: 'سربازان',
    icon: I('soldiers'),
    initialPopulation: 180000,
    initialPerCapita: 20,
  },
  laborers: {
    id: 'laborers',
    name: 'کارگران',
    icon: I('laborers'),
    initialPopulation: 480000,
    initialPerCapita: 8,
  },
  peasants: {
    id: 'peasants',
    name: 'رعایا',
    icon: I('peasants'),
    initialPopulation: 4410000,
    initialPerCapita: 1,
  },
};

// Helper functions
export function getAllFactions() {
  return Object.values(FACTIONS);
}

export function getFaction(factionId) {
  return FACTIONS[factionId];
}

export function getFactionActions(factionId) {
  return Object.values(ACTIONS_BY_FACTION[factionId] || {});
}

export function getAction(factionId, actionType) {
  return ACTIONS_BY_FACTION[factionId]
    ? ACTIONS_BY_FACTION[factionId][actionType]
    : null;
}

export function getSpecialAction(factionId) {
  return SPECIAL_ACTIONS[factionId];
}

export function getAllClasses() {
  return Object.values(CLASSES);
}

export function getClass(classId) {
  return CLASSES[classId];
}

export function formatNumber(num) {
  return Number(num).toLocaleString('fa-IR', { maximumFractionDigits: 0, style: 'decimal' });
}

export function formatPercent(value) {
  if (value == null || isNaN(value)) return '0%';
  return Number(value/100).toLocaleString("fa-IR", {style: "percent", maximumFractionDigits: 1});
}