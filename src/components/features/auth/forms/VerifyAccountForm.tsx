'use client';
import { Loader } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { toast } from 'sonner';

import { useVerifyAccountMutation } from '@/graphql/generated/output';

import useAuth from '@/hooks/useAuth';

import { SETTINGS_LINK } from '@/libs/constants/links.constant';

import AuthWrapper from '../AuthWrapper';

type Props = {};

function VerifyAccountForm({}: Props) {
	const t = useTranslations('auth.verify');
	const { auth } = useAuth();
	const router = useRouter();
	const searchParams = useSearchParams();

	const token = searchParams.get('token') ?? '';

	const [verify] = useVerifyAccountMutation({
		onCompleted() {
			auth();
			toast.success(t('successMessage'));
			router.push(SETTINGS_LINK);
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	useEffect(() => {
		verify({ variables: { data: { token } } });
	}, [token]);

	return (
		<AuthWrapper heading={t('heading')}>
			<div className='flex justify-center'>
				<Loader className='size-8 animate-spin' />
			</div>
		</AuthWrapper>
	);
}

export default VerifyAccountForm;
