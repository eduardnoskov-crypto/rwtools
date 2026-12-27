import type { Category } from './types';
import { bashmak } from './categories/bashmak';
import { ruchnoyInstrument } from './categories/ruchnoy-putevoy-instrument';
import { transport } from './categories/transportnye-putevye-ustroystva';
import { domkraty } from './categories/putevye-gidravlicheskie-domkraty';
import { razgonschiki } from './categories/razgonschiki';
import { benzogayko } from './categories/benzogaykoverty-i-shurupogaechnye-klyuchi';
import { shpalopodboyki } from './categories/shpalopodboyki';
import { relsorez } from './categories/relsoreznye-stanki';
import { elektroagregaty } from './categories/elektroagregaty';

export const categories: Category[] = [
  bashmak,
  ruchnoyInstrument,
  transport,
  domkraty,
  razgonschiki,
  benzogayko,
  shpalopodboyki,
  relsorez,
  elektroagregaty,
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export const totalProducts = categories.reduce((sum, c) => sum + c.products.length, 0);

export type { Category, Product, Spec, FaqItem } from './types';
