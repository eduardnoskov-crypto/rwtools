import type { ImageMetadata } from 'astro';

export interface Spec {
  label: string;
  /** Одно значение или массив значений по колонкам `models` */
  value: string | string[];
}

export interface ProductTable {
  head: string[];
  rows: string[][];
}

export interface Product {
  /** Якорь карточки на странице категории */
  id: string;
  /** Полное название (используется в H3 и микроразметке) */
  name: string;
  /** Короткое название для меню и карточек */
  cardTitle?: string;
  description: string;
  image?: ImageMetadata;
  imageAlt?: string;
  /** Названия исполнений (колонки таблицы характеристик) */
  models?: string[];
  specs?: Spec[];
  /** Произвольная таблица (состав комплекта и т.п.) */
  table?: ProductTable;
  features?: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Category {
  slug: string;
  /** H1 и полное название */
  name: string;
  /** Короткое название для карточек и меню */
  shortName: string;
  /** <title> */
  title: string;
  /** <meta name="description"> */
  description: string;
  /** Краткое описание для карточек каталога */
  excerpt: string;
  /** Вводные абзацы */
  intro: string[];
  image: ImageMetadata;
  imageAlt: string;
  /** CSS object-position для обложки */
  imagePosition?: string;
  /** Ключевые особенности (чипы) */
  highlights: string[];
  products: Product[];
  faq: FaqItem[];
  /** SEO-текст внизу страницы */
  seo: {
    title: string;
    paragraphs: string[];
  };
}
