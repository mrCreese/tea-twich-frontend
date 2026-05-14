'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import { Form } from '@/components/ui/common/Form';
import FormInput from '@/components/ui/shared/FormInput';
import FormInputOTP from '@/components/ui/shared/FormInputOtp';

import { useDeactivateAccountMutation } from '@/graphql/generated/output';

import useAuth from '@/hooks/useAuth';

import { HOME, SETTINGS_LINK } from '@/libs/constants/links.constant';

import AuthWrapper from '../AuthWrapper';

import {
	type TypeDeactivateSchema,
	deactivateSchema
} from '@/shemas/auth/deactivate.schema';

function DeactivateAccountForm() {
	const t = useTranslations('auth.deactivate');
	const { exit } = useAuth();
	const router = useRouter();

	const [isShowConfirm, setIsShowConfirm] = useState<boolean>(false);

	const form = useForm<TypeDeactivateSchema>({
		resolver: zodResolver(deactivateSchema),
		defaultValues: { email: '', password: '' }
	});

	const [deactivate, { loading: isDeativateLoading }] =
		useDeactivateAccountMutation({
			onCompleted(data) {
				if (data.deactivateAccount.message) {
					setIsShowConfirm(true);
				} else {
					exit();
					toast.success('successMessage');
					router.push(HOME);
				}
			},
			onError() {
				toast.error(t('errorMessage'));
			}
		});

	const { isValid } = form.formState;

	function onSubmit(data: TypeDeactivateSchema) {
		deactivate({ variables: { data } });
	}
	return (
		<AuthWrapper
			heading={t('heading')}
			backButtonLabel={t('backButtonLabel')}
			backButtonHref={SETTINGS_LINK}
		>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className='grid gap-y-3'
				>
					{isShowConfirm ? (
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
								name='email'
								label={t('emailLabel')}
								placeholder='john.doe@example'
								description={t('emailDescription')}
								disabled={isDeativateLoading}
							/>

							<FormInput
								control={form.control}
								type='password'
								name='password'
								label={t('passwordLabel')}
								placeholder='********'
								description={t('passwordDescription')}
								disabled={isDeativateLoading}
							/>
						</>
					)}

					<Button
						className='mt-2 w-full'
						disabled={!isValid || isDeativateLoading}
					>
						{t('submitButton')}
					</Button>
				</form>
			</Form>
		</AuthWrapper>
	);
}

export default DeactivateAccountForm;
