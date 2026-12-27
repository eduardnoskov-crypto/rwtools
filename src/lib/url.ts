/**
 * Помощники для внутренних ссылок с учётом базового пути (`base` в astro.config.mjs).
 *
 * На основном домене base = '/', на GitHub Pages — '/rwtools'.
 * В данных и разметке внутренние пути хранятся от корня ('/services/'),
 * а в атрибуты href/src и абсолютные URL подставляются через url() и absUrl().
 */
import { SITE_URL } from '../data/site';

// '' для корня или '/rwtools' для подкаталога (без завершающего слэша)
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Добавляет базовый путь к внутреннему пути сайта. Внешние ссылки и якоря не меняются. */
export function url(path = '/'): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${BASE}${path}`;
}

/** Убирает базовый путь из pathname (для сравнения активного пункта меню). */
export function stripBase(pathname: string): string {
  if (!BASE) return pathname;
  if (pathname === BASE) return '/';
  if (pathname.startsWith(`${BASE}/`)) return pathname.slice(BASE.length);
  return pathname;
}

/** Абсолютный URL для canonical, Open Graph, JSON-LD и карты сайта. */
export function absUrl(path = '/'): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) return path;
  const alreadyPrefixed = BASE !== '' && (path === BASE || path.startsWith(`${BASE}/`));
  const withBase = alreadyPrefixed ? path : url(path);
  return new URL(withBase, `${SITE_URL}/`).href;
}
