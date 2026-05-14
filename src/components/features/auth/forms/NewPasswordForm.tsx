'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import { Form } from '@/components/ui/common/Form';
import FormInput from '@/components/ui/shared/FormInput';

import { useNewPasswordMutation } from '@/graphql/generated/output';

import { LOGIN_LINK } from '@/libs/constants/links.constant';

import AuthWrapper from '../AuthWrapper';

import {
	type TypeNewPasswordSchema,
	newPasswordSchema
} from '@/shemas/auth/new-password.schema';

function NewPasswordForm() {
	const t = useTranslations('auth.newPassword');
	const router = useRouter();
	const params = useParams<{ token: string }>();

	const form = useForm<TypeNewPasswordSchema>({
		resolver: zodResolver(newPasswordSchema),
		defaultValues: { password: '', passwordRepeat: '' }
	});

	const [newPassword, { loading: isLoadingNew }] = useNewPasswordMutation({
		onCompleted() {
			toast.success(t('successMessage'));
			router.push(LOGIN_LINK);
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	const { isValid } = form.formState;

	function onSubmit(data: TypeNewPasswordSchema) {
		newPassword({ variables: { data: { ...data, token: params.token } } });
	}
	return (
		<AuthWrapper
			heading={t('heading')}
			backButtonLabel={t('backButtonLabel')}
			backButtonHref={LOGIN_LINK}
		>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className='grid gap-y-3'
				>
					<FormInput
						control={form.control}
						name='password'
						label={t('passwordLabel')}
						placeholder='********'
						description={t('passwordDescription')}
						disabled={isLoadingNew}
					/>

					<FormInput
						control={form.control}
						type='password'
						name='passwordRepeat'
						label={t('passwordRepeatLabel')}
						placeholder='********'
						description={t('passwordRepeatDescription')}
						disabled={isLoadingNew}
					/>

					<Button
						className='mt-2 w-full'
						disabled={!isValid || isLoadingNew}
					>
						{t('submitButton')}
					</Button>
				</form>
			</Form>
		</AuthWrapper>
	);
}

export default NewPasswordForm;
