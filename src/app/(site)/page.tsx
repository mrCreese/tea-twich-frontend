import { print } from 'graphql';
import { getTranslations } from 'next-intl/server';

import CategoriesList from '@/components/features/category/list/CategoriesList';
import StreamList from '@/components/features/stream/list/StreamList';

import {
	FindRandomCategoriesDocument,
	type FindRandomCategoriesQuery,
	FindRandomStreamsDocument,
	type FindRandomStreamsQuery
} from '@/graphql/generated/output';

import { SERVER_URL } from '@/libs/constants/url.constants';

export const revalidate = 30;

async function findRandomStreams() {
	try {
		// safer than .loc?.source.body
		const query = print(FindRandomStreamsDocument);

		const response = await fetch(SERVER_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ query })
		});

		const data = await response.json();
		return {
			streams: data.data
				.findRandomStreams as FindRandomStreamsQuery['findRandomStreams']
		};
	} catch (error) {
		console.error('FULL ERROR:', error);
		throw error;
	}
}

async function findRandomCategories() {
	try {
		// safer than .loc?.source.body
		const query = print(FindRandomCategoriesDocument);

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
				.findRandomCategories as FindRandomCategoriesQuery['findRandomCategories']
		};
	} catch (error) {
		console.error('FULL ERROR:', error);
		throw error;
	}
}

export default async function HomePage() {
	const t = await getTranslations('home');

	const { streams } = await findRandomStreams();
	const { categories } = await findRandomCategories();

	return (
		<div className='space-y-10'>
			<StreamList heading={t('streamsHeading')} streams={streams} />
			<CategoriesList
				heading={t('streamsHeading')}
				categories={categories}
			/>
		</div>
	);
}
