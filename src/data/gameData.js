import { I } from "../components/Icon";

// Victoria Game Data Constants
export const FACTIONS = {
  landlords: {
    id: 'landlords',
    name: 'اربابان',
    description: 'اشراف فئودال',
    icon: I('landowners'),
    color: '#56478b',
    initialInfluence: 25,
  },
  devout: {
    id: 'devout',
    name: 'مذهبیون',
    description: 'نهاد روحانیان',
    icon: I('devout'),
    color: '#20b290',
    initialInfluence: 24,
  },
  military: {
    id: 'military',
    name: 'نظامیان',
    description: 'نیروهای مسلح',
    icon: I('armed_forces'),
    color: '#8b7713',
    initialInfluence: 18,
  },
  capitalists: {
    id: 'capitalists',
    name: 'سرمایه‌داران',
    description: 'بورژوازی تاجران',
    icon: I('industrialists'),
    color: '#FF8C00',
    initialInfluence: 14,
  },
  intellectuals: {
    id: 'intellectuals',
    name: 'روشنفکران',
    description: 'تحصیل‌کردگان اصلاح‌طلب',
    icon: I('intelligensia'),
    color: '#FFD700',
    initialInfluence: 10,
  },
  workers: {
    id: 'workers',
    name: 'اتحادیه کارگران',
    description: 'جنبش کارگری',
    icon: I('trade_unions'),
    color: '#DC143C',
    initialInfluence: 9,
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
      name: 'محصورسازی',
      icon: '🌾',
      effects: [
        'کشاورزان +۵۰,۰۰۰ نفر',
        'قدرت سیاسی سرانه اشراف +۱۰',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'شبه‌نظامیان خصوصی',
      icon: '⚔️',
      effects: [
        'کارمندان +۱۰,۰۰۰ نفر',
        'قدرت سیاسی سرانه کارگران -۲',
      ],
    },
    influence: {
      type: 'influence',
      name: 'مجالس عیاشی',
      icon: '🍷',
      effects: [
        'قدرت سیاسی سرانه روحانیان -۱۰',
        'گرایش اشراف به اربابان +۲۰',
      ],
    },
  },
  devout: {
    build: {
      type: 'build',
      name: 'گسترش وقف',
      icon: '🕌',
      effects: [
        'قدرت سیاسی سرانه کارمندان -۵',
        'قدرت سیاسی سرانه روحانیان +۱۰',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'اعلام جهاد',
      icon: '📢',
      effects: [
        'کارمندان -۱۰,۰۰۰ نفر',
        'سربازان +۳۰,۰۰۰ نفر',
      ],
    },
    influence: {
      type: 'influence',
      name: 'جشن‌های رمضان',
      icon: '🌙',
      effects: [
        'گرایش همه طبقات به مذهبیون +۵',
        'سربازان -۳۰,۰۰۰ نفر',
      ],
    },
  },
  military: {
    build: {
      type: 'build',
      name: 'اصلاحات پروسی',
      icon: '🎖️',
      effects: [
        'گرایش اشراف به نظامیان +۲۰',
        'قدرت سیاسی سرانه سربازان +۲',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'حکومت نظامی',
      icon: '⚠️',
      effects: [
        'کشاورزان -۵۰,۰۰۰ نفر',
        'قدرت سیاسی سرانه تاجران -۵',
      ],
    },
    influence: {
      type: 'influence',
      name: 'جنگ با کفار',
      icon: '🏴',
      effects: [
        'گرایش همه طبقات به نظامیان +۵',
        'روحانیان +۱۰,۰۰۰ نفر',
      ],
    },
  },
  capitalists: {
    build: {
      type: 'build',
      name: 'صنعتی‌سازی',
      icon: '🏭',
      effects: [
        'کارگران +۱۰۰,۰۰۰ نفر',
        'قدرت سیاسی سرانه تاجران +۵',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'انحصارطلبی',
      icon: '💼',
      effects: [
        'تاجران +۱۰,۰۰۰ نفر',
        'اشراف -۱۰,۰۰۰ نفر',
      ],
    },
    influence: {
      type: 'influence',
      name: 'مطبوعات آزاد',
      icon: '📰',
      effects: [
        'گرایش تاجران به سرمایه‌داران +۲۰',
        'گرایش کارمندان به سرمایه‌داران +۲۰',
      ],
    },
  },
  intellectuals: {
    build: {
      type: 'build',
      name: 'دانشگاه‌های پلی‌تکنیک',
      icon: '🎓',
      effects: [
        'قدرت سیاسی سرانه کارمندان +۵',
        'قدرت سیاسی سرانه اشراف -۱۰',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'نقد سنت',
      icon: '✍️',
      effects: [
        'روحانیان -۱۰,۰۰۰ نفر',
        'قدرت سیاسی سرانه کشاورزان -۲',
      ],
    },
    influence: {
      type: 'influence',
      name: 'نشریات زیرزمینی',
      icon: '📖',
      effects: [
        'گرایش کارمندان به روشنفکران +۲۰',
        'قدرت سیاسی سرانه سربازان -۲',
      ],
    },
  },
  workers: {
    build: {
      type: 'build',
      name: 'تعاونی‌های کارگری',
      icon: '🏘️',
      effects: [
        'قدرت سیاسی سرانه سربازان +۲',
        'قدرت سیاسی سرانه کارگران +۲',
      ],
    },
    pressure: {
      type: 'pressure',
      name: 'اعتصاب عمومی',
      icon: '✊',
      effects: [
        'تاجران -۱۰,۰۰۰ نفر',
        'گرایش تاجران به روشنفکران +۲۰',
      ],
    },
    influence: {
      type: 'influence',
      name: 'بیداری طبقاتی',
      icon: '🚩',
      effects: [
        'گرایش کشاورزان به اتحادیه +۲۰',
        'گرایش کارگران به اتحادیه +۲۰',
      ],
    },
  },
};

export const SPECIAL_ACTIONS = {
  military: {
    id: 'military_coup',
    name: 'کودتای نظامی',
    icon: '🪖',
    description: 'قدرت سیاسی سرانه سربازان +۱۰، دور بعد: هیچ جناحی نمی‌تواند تهاجمی باشد (به جز شما)',
    conditions: [
      'نفوذ نظامیان > ۲۰٪ و هیچ گروه > ۲۵٪',
      'یا حداقل ۳ جناح دیگر تهاجمی باشند',
    ],
  },
  intellectuals: {
    id: 'constitutional_revolution',
    name: 'انقلاب مشروطه',
    icon: '📜',
    description: 'قدرت سیاسی سرانه کارمندان +۵۰، دور بعد: اقدامات نفوذ برای همه مسدود است (به جز شما)',
    conditions: [
      'نفوذ روشنفکران > ۱۵٪ و اربابان < ۲۰٪',
      'شما و ۲ جناح دیگر همکاری داشته باشید',
    ],
  },
  workers: {
    id: 'general_strike',
    name: 'اعتصاب عمومی',
    icon: '✊',
    description: 'قدرت سیاسی سرانه کارگران +۱۰، دور بعد: اقدامات ساخت برای همه مسدود است (به جز شما)',
    conditions: [
      'نفوذ اتحادیه > ۱۵٪ و سرمایه‌داران < ۲۰٪',
      'فقط شما تهاجمی باشید',
    ],
  },
  devout: {
    id: 'issue_fatwa',
    name: 'صدور فتوا',
    icon: '📿',
    description: 'قدرت سیاسی سرانه روحانیان +۵۰، دور بعد: اقدامات فشار برای همه مسدود است (به جز شما)',
    conditions: [
      'نفوذ مذهبیون > ۲۵٪ و ۱ گروه < ۸٪',
      'شما دفاعی و ۲ جناح دیگر تهاجمی باشند',
    ],
  },
  landlords: {
    id: 'coronation_ceremony',
    name: 'جشن تاج‌گذاری',
    icon: '👑',
    description: 'قدرت سیاسی سرانه اشراف +۵۰، دور بعد: همکاری برای همه مسدود است (به جز از/به شما)',
    conditions: [
      'نفوذ اربابان > ۲۵٪ و همه دیگران ≤ ۲۰٪',
      'هیچ کس تهاجمی به شما نباشد',
    ],
  },
  capitalists: {
    id: 'privatization',
    name: 'خصوصی‌سازی',
    icon: '💰',
    description: 'قدرت سیاسی سرانه تاجران +۵۰، دور بعد: دفاعی برای همه مسدود است (به جز شما)',
    conditions: [
      'نفوذ سرمایه‌داران > ۲۰٪ و پرنفوذترین < ۲۵٪',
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
    initialPopulation: 900000,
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
    initialPopulation: 4110000,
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