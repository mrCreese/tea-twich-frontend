'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import {
	Alert,
	AlertDescription,
	AlertTitle
} from '@/components/ui/common/Alert';
import { Button } from '@/components/ui/common/Button';
import { Form } from '@/components/ui/common/Form';
import FormInput from '@/components/ui/shared/FormInput';

import { useResetPasswordMutation } from '@/graphql/generated/output';

import { LOGIN_LINK } from '@/libs/constants/links.constant';

import AuthWrapper from '../AuthWrapper';

import {
	type TypeResetPasswordShema,
	resetPasswordShema
} from '@/shemas/auth/reset-password.schema';

type Props = {};

function ResetAccountForm({}: Props) {
	const [isSuccess, setIsSuccess] = useState<boolean>(false);
	const t = useTranslations('auth.resetPassword');

	const form = useForm<TypeResetPasswordShema>({
		resolver: zodResolver(resetPasswordShema),
		defaultValues: { email: '' }
	});

	const [resetPassword, { loading: isLoadingReset }] =
		useResetPasswordMutation({
			onCompleted() {
				//	toast.success('Registrazione avenuta con successo');
				setIsSuccess(true);
			},
			onError() {
				toast.error(t('errorMessage'));
			}
		});

	const { isValid } = form.formState;

	function onSubmit(data: TypeResetPasswordShema) {
		resetPassword({ variables: { data } });
	}
	return (
		<AuthWrapper
			heading={t('heading')}
			backButtonLabel={t('backButtonLabel')}
			backButtonHref={LOGIN_LINK}
		>
			{isSuccess ? (
				<Alert>
					<CircleCheck className='size-4' />
					<AlertTitle>{t('successAlertTitle')}</AlertTitle>
					<AlertDescription>
						{t('successAlertDescription')}
					</AlertDescription>
				</Alert>
			) : (
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className='grid gap-y-3'
					>
						<FormInput
							control={form.control}
							type='email'
							name='email'
							label={t('emailLabel')}
							placeholder='john.doe@example.com'
							description={t('emailDescription')}
							disabled={isLoadingReset}
						/>

						<Button
							className='mt-2 w-full'
							disabled={!isValid || isLoadingReset}
						>
							{t('submitButton')}
						</Button>
					</form>
				</Form>
			)}
		</AuthWrapper>
	);
}

export default ResetAccountForm;
