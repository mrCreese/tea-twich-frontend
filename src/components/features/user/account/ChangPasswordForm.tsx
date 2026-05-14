'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import { Form } from '@/components/ui/common/Form';
import { Separator } from '@/components/ui/common/Separator';
import { Skeleton } from '@/components/ui/common/Skeleton';
import FormWrapper from '@/components/ui/elements/FormWrapper';
import FormInput from '@/components/ui/shared/FormInput';

import { useChangePasswordMutation } from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import {
	type TypeChangePasswordSchema,
	changePasswordSchema
} from '@/shemas/user/change-password.schema';

function ChangPasswordForm() {
	const t = useTranslations('dashboard.settings.account.password');
	const { isLoadingProfile, refetch } = useCurrent();

	const form = useForm<TypeChangePasswordSchema>({
		resolver: zodResolver(changePasswordSchema),
		values: {
			oldPassword: '',
			newPassword: ''
		}
	});

	const { isValid } = form.formState;

	const [update, { loading: isLoadingUpdate }] = useChangePasswordMutation({
		onCompleted() {
			refetch();
			toast.success(t('successMessage'));
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	const onSubmit = (data: TypeChangePasswordSchema) => {
		update({ variables: { data } });
	};

	return isLoadingProfile ? (
		<ChangePasswordFormSkeleton />
	) : (
		<FormWrapper heading={t('heading')}>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FormInput
						control={form.control}
						type='password'
						name='oldPassword'
						label={t('oldPasswordLabel')}
						placeholder={'********'}
						description={t('oldPasswordDescription')}
						disabled={isLoadingUpdate}
						itemClassName='px-5 pb-3'
					/>
					<Separator className='h-0.5' />
					<FormInput
						control={form.control}
						type='password'
						name='newPassword'
						label={t('newPasswordLabel')}
						placeholder={'********'}
						description={t('newPAsswordDescription')}
						disabled={isLoadingUpdate}
						itemClassName='px-5 py-3'
					/>

					<Separator className='h-0.5' />
					<div className='flex justify-end p-5'>
						<Button
							type='submit'
							disabled={!isValid || isLoadingUpdate}
						>
							{t('submitButton')}
						</Button>
					</div>
				</form>
			</Form>
		</FormWrapper>
	);
}

export function ChangePasswordFormSkeleton() {
	return <Skeleton className='h-96 w-full' />;
}

export default ChangPasswordForm;
