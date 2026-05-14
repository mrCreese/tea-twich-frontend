'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

import { Button } from '@/components/ui/common/Button';

import useAuth from '@/hooks/useAuth';

import { CREATE_LINK, LOGIN_LINK } from '@/libs/constants/links.constant';

import ProfileMenu from './ProfileMenu';

export default function HeaderMenu() {
	const t = useTranslations('layout.headerMenu');
	const { isAuthenticated } = useAuth();

	return (
		<div className='ml-auto flex items-center gap-x-4'>
			{isAuthenticated ? (
				<ProfileMenu />
			) : (
				<>
					<Link href={LOGIN_LINK}>
						<Button variant={'secondary'}>{t('login')}</Button>
					</Link>
					<Link href={CREATE_LINK}>
						<Button>{t('register')}</Button>
					</Link>
				</>
			)}
		</div>
	);
}
