import { routing } from '@/features/i18n/routing';

export const locales = routing.locales;
export const defaultLocale = routing.defaultLocale;
export const toLocale = (value) => (locales.includes(value) ? value : null);
