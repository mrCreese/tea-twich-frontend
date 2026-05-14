'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import { Form } from '@/components/ui/common/Form';
import FormInput from '@/components/ui/shared/FormInput';
import FormInputOTP from '@/components/ui/shared/FormInputOtp';

import { useLoginUserMutation } from '@/graphql/generated/output';

import useAuth from '@/hooks/useAuth';

import {
	CREATE_LINK,
	RECOVERY_LINK,
	SETTINGS_LINK
} from '@/libs/constants/links.constant';

import AuthWrapper from '../AuthWrapper';

import { type TypeLoginSchema, loginSchema } from '@/shemas/auth/login.schema';

function LoginForm() {
	const t = useTranslations('auth.login');
	const { auth } = useAuth();
	const router = useRouter();

	const [isShowTwoFactor, setIsShowTwoFactor] = useState<boolean>(false);

	const form = useForm<TypeLoginSchema>({
		resolver: zodResolver(loginSchema),
		defaultValues: { login: '', password: '' }
	});

	const [login, { loading: isLoadingLogin }] = useLoginUserMutation({
		onCompleted(data) {
			if (data.loginUser.message) {
				setIsShowTwoFactor(true);
			} else {
				auth();
				toast.success('successMessage');
				router.push(SETTINGS_LINK);
			}
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	const { isValid } = form.formState;

	function onSubmit(data: TypeLoginSchema) {
		login({ variables: { data } });
	}
	return (
		<AuthWrapper
			heading={t('heading')}
			backButtonLabel={t('backButtonLabel')}
			backButtonHref={CREATE_LINK}
		>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className='grid gap-y-3'
				>
					{isShowTwoFactor ? (
						<FormInputOTP
							control={form.control}
							name='pin'
							type='text'
							label={t('pinLabel')}
							description={t('pinDescription')}
						/>
					) : (
						<>
							<FormInput
								control={form.control}
								name='login'
								label={t('loginLabel')}
								placeholder='johndoe'
								description={t('loginDescription')}
								disabled={isLoadingLogin}
							/>

							<FormInput
								control={form.control}
								type='password'
								name='password'
								label={t('passwordLabel')}
								placeholder='********'
								description={t('passwordDescription')}
								disabled={isLoadingLogin}
							>
								<Link
									href={RECOVERY_LINK}
									className='ml-auto inline-block text-sm'
								>
									{t('forgotPassword')}
								</Link>
							</FormInput>
						</>
					)}

					<Button
						className='mt-2 w-full'
						disabled={!isValid || isLoadingLogin}
					>
						{t('submitButton')}
					</Button>
				</form>
			</Form>
		</AuthWrapper>
	);
}

export default LoginForm;
