// src/i18n/utils.ts
import { defaultLang, ui } from './ui';

export type Lang = keyof typeof ui;
export type TranslationKey = keyof (typeof ui)[typeof defaultLang];

//Obtengo el idioma basandome en la URL actual
export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

// Retorna la funcion 't()' para traducir textos en tus componentes
export function useTranslations(lang: keyof typeof ui) {
  return function t(key: TranslationKey): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}
