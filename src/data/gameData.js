// Victoria Game Data Constants

export const FACTIONS = {
  landlords: {
    id: 'landlords',
    name: 'اربابان',
    description: 'اشراف فئودال',
    icon: '👑',
    color: '#8B4789',
    initialInfluence: 24,
  },
  devout: {
    id: 'devout',
    name: 'مذهبیون',
    description: 'نهاد روحانیان',
    icon: '⛪',
    color: '#20B2AA',
    initialInfluence: 26,
  },
  military: {
    id: 'military',
    name: 'نظامیان',
    description: 'نیروهای مسلح',
    icon: '🪖',
    color: '#8B4513',
    initialInfluence: 18,
  },
  capitalists: {
    id: 'capitalists',
    name: 'سرمایه‌داران',
    description: 'بورژوازی تاجران',
    icon: '💰',
    color: '#FF8C00',
    initialInfluence: 16,
  },
  intellectuals: {
    id: 'intellectuals',
    name: 'روشنفکران',
    description: 'اصلاح‌طلبان',
    icon: '📚',
    color: '#FFD700',
    initialInfluence: 10,
  },
  workers: {
    id: 'workers',
    name: 'اتحادیه کارگران',
    description: 'جنبش کارگری',
    icon: '🔨',
    color: '#DC143C',
    initialInfluence: 6,
  },
};

export const STANCES = {
  defensive: {
    id: 'defensive',
    name: 'دفاعی',
    icon: '🛡️',
    description: 'اقدامات شما عادی می‌مانند و مصون از تضعیف یا تقویت هستند',
    color: '#4B5563',
  },
  cooperative: {
    id: 'cooperative',
    name: 'همکاری',
    icon: '🤝',
    description: 'اقدامات هدف شما یک سطح تقویت می‌شود',
    color: '#059669',
  },
  aggressive: {
    id: 'aggressive',
    name: 'تهاجمی',
    icon: '⚔️',
    description: 'اقدامات شما یک سطح تقویت و اقدامات هدف یک سطح تضعیف می‌شود',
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
      name: 'محصورسازی',
      icon: '🌾',
      description: 'کشاورزان +30k، قدرت سیاسی اشراف +10',
    },
    pressure: {
      name: 'شبه‌نظامیان خصوصی',
      icon: '⚔️',
      description: 'کارمندان +15k، قدرت سیاسی کارگران -2',
    },
    influence: {
      name: 'مجالس عیاشی',
      icon: '🍷',
      description: 'قدرت سیاسی روحانیان -10، گرایش اشراف به اربابان +20',
    },
  },
  devout: {
    build: {
      name: 'گسترش وقف',
      icon: '🕌',
      description: 'قدرت سیاسی کارمندان -5، قدرت سیاسی روحانیان +10',
    },
    pressure: {
      name: 'اعلام جهاد',
      icon: '📢',
      description: 'کارمندان -15k، سربازان +30k',
    },
    influence: {
      name: 'جشن‌های رمضان',
      icon: '🌙',
      description: 'گرایش همه طبقات به مذهبیون +5، سربازان -30k',
    },
  },
  military: {
    build: {
      name: 'اصلاحات پروسی',
      icon: '🎖️',
      description: 'گرایش اشراف به نظامیان +20، قدرت سیاسی سربازان +2',
    },
    pressure: {
      name: 'حکومت نظامی',
      icon: '⚠️',
      description: 'کشاورزان -30k، قدرت سیاسی تاجران -5',
    },
    influence: {
      name: 'جنگ با کفار',
      icon: '🏴',
      description: 'گرایش همه طبقات به نظامیان +5، روحانیان +10k',
    },
  },
  capitalists: {
    build: {
      name: 'صنعتی‌سازی',
      icon: '🏭',
      description: 'کارگران +30k، قدرت سیاسی تاجران +5',
    },
    pressure: {
      name: 'انحصارطلبی',
      icon: '💼',
      description: 'تاجران +15k، اشراف -10k',
    },
    influence: {
      name: 'مطبوعات آزاد',
      icon: '📰',
      description: 'گرایش تاجران به سرمایه‌داران +20، گرایش کارمندان به سرمایه‌داران +20',
    },
  },
  intellectuals: {
    build: {
      name: 'دانشگاه‌های پلی‌تکنیک',
      icon: '🎓',
      description: 'قدرت سیاسی کارمندان +5، قدرت سیاسی اشراف -10',
    },
    pressure: {
      name: 'نقد سنت',
      icon: '✍️',
      description: 'روحانیان -10k، قدرت سیاسی کشاورزان -2',
    },
    influence: {
      name: 'نشریات زیرزمینی',
      icon: '📖',
      description: 'گرایش کارمندان به روشنفکران +20، قدرت سیاسی سربازان -2',
    },
  },
  workers: {
    build: {
      name: 'تعاونی‌های کارگری',
      icon: '🏘️',
      description: 'قدرت سیاسی سربازان +2، قدرت سیاسی کارگران +2',
    },
    pressure: {
      name: 'اعتصاب عمومی',
      icon: '✊',
      description: 'تاجران -15k، گرایش تاجران به روشنفکران +20',
    },
    influence: {
      name: 'بیداری طبقاتی',
      icon: '🚩',
      description: 'گرایش کشاورزان به اتحادیه +20، گرایش کارگران به اتحادیه +20',
    },
  },
};

export const CLASSES = {
  nobles: {
    id: 'nobles',
    name: 'اشراف',
    icon: '👑',
    initialPopulation: 120000,
    initialPerCapita: 300,
  },
  clergy: {
    id: 'clergy',
    name: 'روحانیان',
    icon: '⛪',
    initialPopulation: 120000,
    initialPerCapita: 180,
  },
  merchants: {
    id: 'merchants',
    name: 'تاجران',
    icon: '💰',
    initialPopulation: 60000,
    initialPerCapita: 150,
  },
  bureaucrats: {
    id: 'bureaucrats',
    name: 'کارمندان',
    icon: '🏛️',
    initialPopulation: 30000,
    initialPerCapita: 120,
  },
  farmers: {
    id: 'farmers',
    name: 'کشاورزان',
    icon: '🌾',
    initialPopulation: 900000,
    initialPerCapita: 12,
  },
  soldiers: {
    id: 'soldiers',
    name: 'سربازان',
    icon: '🪖',
    initialPopulation: 180000,
    initialPerCapita: 20,
  },
  laborers: {
    id: 'laborers',
    name: 'کارگران',
    icon: '🔨',
    initialPopulation: 480000,
    initialPerCapita: 8,
  },
  peasants: {
    id: 'peasants',
    name: 'رعایا',
    icon: '🛖',
    initialPopulation: 4110000,
    initialPerCapita: 5,
  },
};

export const GOVERNMENTS = {
  absolute_monarchy: {
    id: 'absolute_monarchy',
    name: 'سلطنت مطلقه',
    icon: '👑',
    description: 'گروه حاکم: اربابان (ثابت)',
  },
  constitutional: {
    id: 'constitutional',
    name: 'مشروطه',
    icon: '📜',
    description: 'گروه حاکم: جناح با بیشترین نفوذ',
  },
  military_dictatorship: {
    id: 'military_dictatorship',
    name: 'دیکتاتوری نظامی',
    icon: '⚔️',
    description: 'گروه حاکم: نظامیان (ثابت)',
  },
  republic: {
    id: 'republic',
    name: 'جمهوری',
    icon: '🗳️',
    description: 'گروه حاکم: انتخاب شده',
  },
};

export const INDICATORS = {
  legitimacy: { name: 'مشروعیت', icon: '⚖️' },
  security: { name: 'امنیت', icon: '🛡️' },
  literacy: { name: 'سوادآموزی', icon: '📖' },
  religious_authority: { name: 'اقتدار دینی', icon: '🕌' },
  industrialization: { name: 'صنعتی‌سازی', icon: '🏭' },
};

export const TOTAL_ROUNDS = 7;
export const TOTAL_POPULATION = 6000000;

// Helper function to get faction data by ID
export function getFaction(factionId) {
  return FACTIONS[factionId];
}

// Helper function to get all factions as array
export function getAllFactions() {
  return Object.values(FACTIONS);
}

// Helper function to format numbers (Persian numerals)
export function formatNumber(num) {
  if (typeof num !== 'number') return num;
  
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  
  return num
    .toLocaleString('en-US')
    .split('')
    .map(char => {
      const digit = parseInt(char);
      return isNaN(digit) ? char : persianDigits[digit];
    })
    .join('');
}

// Helper function to format percentage
export function formatPercent(num) {
  if (typeof num !== 'number') return num;
  return formatNumber(num.toFixed(1)) + '٪';
}

// Helper function to get faction actions
export function getFactionActions(factionId) {
  const factionActions = ACTIONS_BY_FACTION[factionId];
  if (!factionActions) return [];
  
  return [
    {
      type: 'build',
      name: factionActions.build.name,
      icon: factionActions.build.icon,
      effects: [factionActions.build.description],
    },
    {
      type: 'pressure',
      name: factionActions.pressure.name,
      icon: factionActions.pressure.icon,
      effects: [factionActions.pressure.description],
    },
    {
      type: 'influence',
      name: factionActions.influence.name,
      icon: factionActions.influence.icon,
      effects: [factionActions.influence.description],
    },
  ];
}
