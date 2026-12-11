import { initReactI18next } from 'react-i18next';
import dayjs from 'dayjs';
import { createInstance } from 'i18next';

import enTranslation from './locales/en';
import zhCNTranslation from './locales/zh-CN';

import 'dayjs/locale/zh-cn';

import type { TranslationKey } from './locales/en';
import type { Language, LanguageOption, TranslationParams, TranslationValue } from './types';

type ResourceNode = {
  [key: string]: ResourceNode | string;
};

type PluggableDictionary = Record<string, TranslationValue>;

export const LANGUAGES: LanguageOption[] = [
  { id: 'en', label: 'English' },
  { id: 'zh-CN', label: '简体中文' },
];

export const LANGUAGE_STORAGE_KEY = 'webui-language';

const readStoredLanguage = (): Language | undefined => {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (stored === 'en' || stored === 'zh-CN') return stored;
  } catch {
    // Storage can be unavailable in private browsing or in tests.
  }

  return undefined;
};

const detectBrowserLanguage = (): Language => {
  // Vitest runs in Node with a navigator but no window; tests expect English.
  if (typeof window === 'undefined') return 'en';

  const preferred = [...(navigator.languages ?? []), navigator.language];

  return preferred.some(language => language.toLowerCase().startsWith('zh')) ? 'zh-CN' : 'en';
};

const initialLanguage = readStoredLanguage() ?? detectBrowserLanguage();

const logKeyCollision = (key: string, conflictingPath: string) => {
  console.error(
    `[i18n] Dictionary key "${key}" collides with "${conflictingPath}"; the conflicting value was ignored.`,
  );
};

const setNestedValue = (resource: ResourceNode, dottedKey: string, value: string) => {
  const segments = dottedKey.split('.');
  let node = resource;

  for (let index = 0; index < segments.length - 1; index += 1) {
    const segment = segments[index];
    const existing = node[segment];

    if (typeof existing === 'string') {
      logKeyCollision(dottedKey, segments.slice(0, index + 1).join('.'));
      return;
    }

    if (!existing) node[segment] = {};
    node = node[segment] as ResourceNode;
  }

  const leaf = segments[segments.length - 1];

  if (leaf in node) {
    logKeyCollision(dottedKey, leaf);
    return;
  }

  node[leaf] = value;
};

const buildResource = (dictionary: PluggableDictionary): ResourceNode => {
  const resource: ResourceNode = {};

  for (const [key, value] of Object.entries(dictionary)) {
    if (typeof value === 'string') {
      setNestedValue(resource, key, value);
    } else {
      setNestedValue(resource, `${key}_one`, value.one);
      setNestedValue(resource, `${key}_other`, value.other);
    }
  }

  return resource;
};

const i18n = createInstance();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: buildResource(enTranslation) },
    'zh-CN': { translation: buildResource(zhCNTranslation) },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  supportedLngs: ['en', 'zh-CN'],
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
  initAsync: false,
  missingKeyHandler: (languages, _namespace, key) => {
    console.warn(`[i18n] Missing translation for "${key}" in "${languages.join(', ')}".`);
  },
}).catch(error => console.error('[i18n] Failed to initialize i18next.', error));

const applyLanguageSideEffects = (language: Language) => {
  dayjs.locale(language === 'zh-CN' ? 'zh-cn' : 'en');

  if (typeof document !== 'undefined') document.documentElement.lang = language;
};

applyLanguageSideEffects(initialLanguage);

export const getLanguage = (): Language => (i18n.resolvedLanguage === 'zh-CN' ? 'zh-CN' : 'en');

export const setLanguage = (language: Language) => {
  applyLanguageSideEffects(language);
  i18n
    .changeLanguage(language)
    .catch(error => console.error(`[i18n] Failed to switch language to "${language}".`, error));

  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Persisting the preference is best-effort.
  }
};

export const changeLanguage = (language: Language) => {
  if (language === getLanguage()) return;

  setLanguage(language);

  // Reload so copy kept in module-level constants is re-evaluated.
  globalThis.location?.reload();
};

export const translate = (key: TranslationKey, params?: TranslationParams): string => i18n.t(key, params ?? {});

export const translateFor = (language: Language, key: TranslationKey, params?: TranslationParams): string =>
  i18n.getFixedT(language)(key, params ?? {});

export * from './types';
export type { TranslationKey } from './locales/en';
