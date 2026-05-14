'use server';

import { cookies } from 'next/headers';

import { COOKIE_NAME, Language, defaultLanguage } from '@/libs/i18n/config';

export async function getCurrentLanguage() {
	const cookieStore = await cookies();

	const language = cookieStore.get(COOKIE_NAME)?.value ?? defaultLanguage;

	return language;
}

export async function setLanguage(language: Language) {
	const cookiesStore = await cookies();

	return cookiesStore.set(COOKIE_NAME, language);
}
