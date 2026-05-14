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

import { useChangeEmailMutation } from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import {
	type TypeChangeEmailSchema,
	changeEmailSchema
} from '@/shemas/user/change-email.schema';

function ChangEmailForm() {
	const t = useTranslations('dashboard.settings.account.email');
	const { user, isLoadingProfile, refetch } = useCurrent();

	const form = useForm<TypeChangeEmailSchema>({
		resolver: zodResolver(changeEmailSchema),
		values: {
			email: user?.email ?? ''
		}
	});

	const { isValid, isDirty } = form.formState;

	const [update, { loading: isLoadingUpdate }] = useChangeEmailMutation({
		onCompleted() {
			refetch();
			toast.success(t('successMessage'));
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	const onSubmit = (data: TypeChangeEmailSchema) => {
		update({ variables: { data } });
	};

	return isLoadingProfile ? (
		<ChangeEmailFormSkeleton />
	) : (
		<FormWrapper heading={t('heading')}>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FormInput
						control={form.control}
						type='email'
						name='email'
						label={t('emailLabel')}
						placeholder={'john.doe@example.com'}
						description={t('emailDescription')}
						disabled={isLoadingUpdate}
						itemClassName='px-5 pb-3'
					/>

					<Separator className='h-0.5' />
					<div className='flex justify-end p-5'>
						<Button
							type='submit'
							disabled={!isValid || !isDirty || isLoadingUpdate}
						>
							{t('submitButton')}
						</Button>
					</div>
				</form>
			</Form>
		</FormWrapper>
	);
}

export function ChangeEmailFormSkeleton() {
	return <Skeleton className='h-64 w-full' />;
}

export default ChangEmailForm;
