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

import { useCreateUserMutation } from '@/graphql/generated/output';

import { LOGIN_LINK } from '@/libs/constants/links.constant';

import AuthWrapper from '../AuthWrapper';

import {
	type TypeCreateAccountSchema,
	createAccountShema
} from '@/shemas/auth/create-account.schema';

function CreateAccountForm() {
	const [isSuccess, setIsSuccess] = useState<boolean>(false);
	const t = useTranslations('auth.register');

	const form = useForm<TypeCreateAccountSchema>({
		resolver: zodResolver(createAccountShema),
		defaultValues: { username: '', email: '', password: '' }
	});

	const [create, { loading: isLoadingCreate }] = useCreateUserMutation({
		onCompleted() {
			//	toast.success('Registrazione avenuta con successo');
			setIsSuccess(true);
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	const { isValid } = form.formState;

	function onSubmit(data: TypeCreateAccountSchema) {
		create({ variables: { data } });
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
					<AlertTitle>{t('successAlert')}</AlertTitle>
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
							name='username'
							label={t('usernameLabel')}
							placeholder='johndoe'
							description={t('usernameDescription')}
							disabled={isLoadingCreate}
						/>

						<FormInput
							control={form.control}
							type='email'
							name='email'
							label={t('emailLabel')}
							placeholder='john.doe@example.com'
							description={t('emailDescription')}
							disabled={isLoadingCreate}
						/>
						<FormInput
							control={form.control}
							name='password'
							label={t('passwordLabel')}
							placeholder='********'
							description={t('passwordDescription')}
							disabled={isLoadingCreate}
						/>

						<Button
							className='mt-2 w-full'
							disabled={!isValid || isLoadingCreate}
						>
							{t('submitButton')}
						</Button>
					</form>
				</Form>
			)}
		</AuthWrapper>
	);
}

export default CreateAccountForm;
