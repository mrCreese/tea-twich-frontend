'use client';

import { SearchIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { type SubmitEvent, useEffect, useState } from 'react';

import { Button } from '@/components/ui/common/Button';
import { Input } from '@/components/ui/common/Input';

import { STREAMS_LINK } from '@/libs/constants/links.constant';

export default function Search() {
	const t = useTranslations('layout.search');

	const searchParams = useSearchParams();
	const [searchTerm, setSearchTerm] = useState<string>('');
	const router = useRouter();

	useEffect(() => {
		const currentTerm = searchParams.get('searchTerm')?.trim() ?? '';
		setSearchTerm(currentTerm);
	}, [searchParams]);

	function onSubmit(e: SubmitEvent<HTMLFormElement>) {
		e.preventDefault();

		if (!searchTerm.trim()) {
			router.push(STREAMS_LINK);
			return;
		}

		router.push(`${STREAMS_LINK}?searchTerm=${searchTerm}`);
	}
	return (
		<div className='ml-auto hidden lg:block'>
			<form className='relative flex items-center' onSubmit={onSubmit}>
				<Input
					placeholder={t('placeholder')}
					type='text'
					value={searchTerm}
					onChange={e => setSearchTerm(e.target.value)}
					className='w-full rounded-full pr-10 pl-4 lg:w-100'
				/>
				<Button className='absolute right-0.5 h-9' type='submit'>
					<SearchIcon className='absolute size-4.5' />
				</Button>
			</form>
		</div>
	);
}
