// Домен берётся из `site` в astro.config.mjs (переопределяется через SITE_URL при сборке).
export const SITE_URL = (import.meta.env.SITE || 'https://rwtools.ru').replace(/\/+$/, '');

export const company = {
  name: 'АО «Желдоркомплект-Екатеринбург»',
  shortName: 'Желдоркомплект-Екатеринбург',
  brand: 'Желдоркомплект',
  brandSuffix: 'Екатеринбург',
  slogan: 'Всё для железной дороги!',
  legalName: 'АО «Желдоркомплект-Екатеринбург»',
  founded: 1999,
  description:
    'Производство и поставка железнодорожного путевого инструмента, оборудования и приспособлений для строительства, ремонта и текущего содержания путей. Екатеринбург, доставка по всей России.',
  address: {
    office: 'Свердловская область, г. Екатеринбург, ул. Таганская, 55А, офис 302',
    officeShort: 'г. Екатеринбург, ул. Таганская, 55А, офис 302',
    officeStreet: 'ул. Таганская, 55А, офис 302',
    warehouse: 'Свердловская область, г. Екатеринбург, ул. Полевая, 78',
    warehouseShort: 'г. Екатеринбург, ул. Полевая, 78',
    city: 'Екатеринбург',
    region: 'Свердловская область',
    country: 'RU',
  },
  phones: [
    { display: '+7 (343) 228-34-51', href: 'tel:+73432283451', label: 'Приёмная, многоканальный' },
    { display: '+7 904 988-50-81', href: 'tel:+79049885081', label: 'Мобильный' },
    { display: '+7 922 213-84-75', href: 'tel:+79222138475', label: 'Мобильный' },
  ],
  phoneExtensions: '228-34-51 (52, 53, 54, 55)',
  emails: [
    { display: 'rwp@rwtools.ru', href: 'mailto:rwp@rwtools.ru', label: 'Основной' },
    { display: 'pii@rwtools.ru', href: 'mailto:pii@rwtools.ru', label: 'Коммерческие предложения' },
    { display: 'secretar@rwtools.ru', href: 'mailto:secretar@rwtools.ru', label: 'Секретариат' },
    { display: 'nifontov71@list.ru', href: 'mailto:nifontov71@list.ru', label: 'Дополнительный' },
  ],
  director: 'Воронцов Андрей Федорович',
  directorTitle: 'Генеральный директор',
} as const;

export const mainPhone = company.phones[0];
export const mainEmail = company.emails[0];

/** Навигация в шапке и подвале */
export const nav = [
  { label: 'О компании', href: '/about/' },
  { label: 'Товары', href: '/services/' },
  { label: 'Доставка', href: '/dostav/' },
  { label: 'Вопрос-ответ', href: '/faq/' },
  { label: 'Отзывы', href: '/reviews/' },
  { label: 'Новости', href: '/news/' },
  { label: 'Контакты', href: '/feedback/' },
] as const;
