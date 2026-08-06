import { print } from 'graphql';
import { MetadataRoute } from 'next';

import {
	FindAllCategoriesDocument,
	type FindAllCategoriesQuery
} from '@/graphql/generated/output';

import { CATEGORIES_LINK } from '@/libs/constants/links.constant';
import { APP_URL, SERVER_URL } from '@/libs/constants/url.constants';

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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const { categories } = await findAllCategories();
	const routes: MetadataRoute.Sitemap = [
		{ url: APP_URL, lastModified: new Date().toISOString(), priority: 1.0 },
		{
			url: '/Streams',
			lastModified: new Date().toISOString(),
			priority: 0.8
		},
		{
			url: '/categories',
			lastModified: new Date().toISOString(),
			priority: 0.7
		}
	];

	categories.forEach(category =>
		routes.push({
			url: APP_URL + CATEGORIES_LINK + `/${category.slug}`,
			lastModified: category.updatedAt,
			priority: 0.6
		})
	);
}
