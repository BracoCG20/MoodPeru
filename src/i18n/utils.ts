// src/i18n/utils.ts
import { defaultLang, ui } from './ui';

//Obtengo el idioma basandome en la URL actual
export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

// Retorna la funcion 't()' para traducir textos en tus componentes
export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}
