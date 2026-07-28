'use client';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import Heading from '@/components/ui/elements/Heading';

import { type FindCategoryBySlugQuery } from '@/graphql/generated/output';

import { getMediaSource } from '@/utils/get-media-source';

import StreamList from '../../stream/list/StreamList';

type Props = {
	category: FindCategoryBySlugQuery['findCategoryBySlug'];
};

function CategoryOverview({ category }: Props) {
	const t = useTranslations('categories.overview');

	return (
		<div className='space-y-8'>
			<div className='gap-x-6 lg:flex lg:space-y-6'>
				<Image
					src={getMediaSource(category.thumbnailUrl)}
					alt={category.title}
					width={192}
					height={256}
					unoptimized
					className='rounded-xl object-cover'
				/>
				<Heading
					title={category.title}
					description={category.description ?? ''}
					size={'xl'}
				/>
			</div>
			<StreamList heading={t('heading')} streams={category.streams} />
		</div>
	);
}

export default CategoryOverview;
