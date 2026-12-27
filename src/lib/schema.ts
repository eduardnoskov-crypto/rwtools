import { SITE_URL, company } from '../data/site';
import type { Category, FaqItem, Product } from '../data/types';

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: company.name,
    legalName: company.legalName,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    image: `${SITE_URL}/og-cover.jpg`,
    description: company.description,
    foundingDate: String(company.founded),
    email: company.emails[0].display,
    telephone: '+7-343-228-34-51',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Таганская, 55А, офис 302',
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      addressCountry: 'RU',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+7-343-228-34-51',
        email: company.emails[0].display,
        contactType: 'sales',
        areaServed: 'RU',
        availableLanguage: 'Russian',
      },
      {
        '@type': 'ContactPoint',
        telephone: '+7-904-988-50-81',
        contactType: 'customer service',
        areaServed: 'RU',
        availableLanguage: 'Russian',
      },
    ],
  };
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: company.name,
    image: `${SITE_URL}/og-cover.jpg`,
    url: `${SITE_URL}/`,
    telephone: '+7-343-228-34-51',
    email: company.emails[0].display,
    parentOrganization: { '@id': ORG_ID },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Таганская, 55А, офис 302',
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      addressCountry: 'RU',
    },
    areaServed: { '@type': 'Country', name: 'Россия' },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: company.name,
    url: `${SITE_URL}/`,
    inLanguage: 'ru-RU',
    publisher: { '@id': ORG_ID },
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbSchema(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.href, SITE_URL).href,
    })),
  };
}

export function itemListSchema(name: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: new URL(item.url, SITE_URL).href,
    })),
  };
}

export function productSchema(product: Product, category: Category) {
  const url = new URL(`/services/${category.slug}/#${product.id}`, SITE_URL).href;
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    url,
    category: category.name,
  };

  if (product.image) {
    data.image = new URL(product.image.src, SITE_URL).href;
  }

  if (product.models?.length) {
    data.model = product.models.join(', ');
  }

  // Цены не публикуются (по запросу), поэтому блок offers не добавляется.
  return data;
}

export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
