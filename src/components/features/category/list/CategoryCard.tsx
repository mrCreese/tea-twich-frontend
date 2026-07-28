'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { type FindRandomCategoriesQuery } from '@/graphql/generated/output';

import useSidebar from '@/hooks/useSidebar';

import { CATEGORIES_LINK } from '@/libs/constants/links.constant';

import { getRandomColor } from '@/utils/colors';
import { getMediaSource } from '@/utils/get-media-source';
import { cn } from '@/utils/tw-merge';

type Props = {
	category: FindRandomCategoriesQuery['findRandomCategories'][0];
};

function CategoryCard({ category }: Props) {
	const [randomColor, setRandomColor] = useState('');
	const { isCollapsed } = useSidebar();

	useEffect(() => {
		setRandomColor(getRandomColor());
	}, []);
	return (
		<Link
			href={`${CATEGORIES_LINK}/${category.slug}`}
			className='h-full w-full space-y-3'
		>
			<div
				className={cn(
					'group relative cursor-pointer rounded-md',
					isCollapsed ? 'h-60' : 'h-52'
				)}
			>
				<div
					className='absolute inset-0 flex items-center justify-center rounded-xl opacity-0 transition-opacity group-hover:opacity-100'
					style={{ backgroundColor: randomColor }}
				/>

				<Image
					src={getMediaSource(category.thumbnailUrl)}
					alt={category.title}
					fill
					unoptimized
					className='rounded-lg object-cover transition-transform group-hover:translate-x-2 group-hover:-translate-y-2'
				/>
			</div>
			<div>
				<h2 className='text-foreground hover:text-primary truncate text-base font-semibold'>
					{category.title}
				</h2>
			</div>
		</Link>
	);
}

export default CategoryCard;
