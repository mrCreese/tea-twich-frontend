'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';

import LogoImage from '@/components/images/LogoImage';

import { HOME } from '@/libs/constants/links.constant';

export default function Logo() {
	const t = useTranslations('layout.logo');
	return (
		<Link
			href={HOME}
			className='flex items-center gap-x-4 transition-opacity hover:opacity-75'
		>
			<LogoImage />
			<div className='hidden leading-tight lg:block'>
				<h2 className='text-accent-foreground text-lg font-semibold tracking-wider'>
					TeaStreamCreese
				</h2>
				<p className='text-muted-foreground text-sm'>{t('platform')}</p>
			</div>
		</Link>
	);
}
