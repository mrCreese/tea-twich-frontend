export const COOKIE_NAME = 'language';
export const languages = ['en', 'it'] as const;
export const defaultLanguage: Language = 'it';

export type Language = (typeof languages)[number];
