import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

import { Button } from '@/components/ui/common/Button';

import { HOME } from '@/libs/constants/links.constant';

export default async function notFound() {
	const t = await getTranslations('notFound');
	return (
		<div className='fle h-full w-full flex-col items-center justify-center'>
			<div className='px-4 py-10 text-center sm:px-6 lg:px-8'>
				<h1 className='text-foreground block text-7xl font-bold sm:text-9xl'>
					404
				</h1>
				<p className='text-muted-foreground mt-3'>{t('description')}</p>
				<Link
					href={HOME}
					className='sam:gap-3 mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row'
				>
					<Button variant={'secondary'}>{t('backToHome')}</Button>
				</Link>
			</div>
		</div>
	);
}
