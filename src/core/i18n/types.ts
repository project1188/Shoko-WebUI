export type Language = 'en' | 'zh-CN';

export type LanguageOption = {
  id: Language;
  label: string;
};

export type PluralForms = {
  one: string;
  other: string;
};

export type TranslationValue = PluralForms | string;

export type TranslationParams = Record<string, number | string>;
