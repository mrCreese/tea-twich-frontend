import { print } from 'graphql';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import CategoriesList from '@/components/features/category/list/CategoriesList';

import {
	FindAllCategoriesDocument,
	type FindAllCategoriesQuery
} from '@/graphql/generated/output';

import { SERVER_URL } from '@/libs/constants/url.constants';

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('categories');
	return {
		title: t('heading')
	};
}

async function findAllCategories() {
	try {
		// safer than .loc?.source.body
		const query = print(FindAllCategoriesDocument);

		const response = await fetch(SERVER_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ query })
		});

		const data = await response.json();
		return {
			categories: data.data
				.findAllCategories as FindAllCategoriesQuery['findAllCategories']
		};
	} catch (error) {
		console.error('FULL ERROR:', error);
		throw error;
	}
}

export default async function CategoriesPage() {
	const t = await getTranslations('categories');

	const { categories } = await findAllCategories();

	return (
		<div className='space-y-10'>
			<CategoriesList heading={t('heading')} categories={categories} />
		</div>
	);
}
