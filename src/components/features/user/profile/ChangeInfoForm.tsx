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
import FormTextarea from '@/components/ui/shared/FormTextArea';

import { useChangeProfileInfoMutation } from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import {
	type TypeChangeInfoSchema,
	changeInfoSchema
} from '@/shemas/user/change-info.schema';

function ChangeInfoForm() {
	const t = useTranslations('dashboard.settings.profile.info');
	const { user, isLoadingProfile, refetch } = useCurrent();

	const form = useForm<TypeChangeInfoSchema>({
		resolver: zodResolver(changeInfoSchema),
		values: {
			username: user?.username ?? '',
			displayName: user?.displayName ?? '',
			bio: user?.bio ?? ''
		}
	});

	const { isValid, isDirty } = form.formState;

	const [update, { loading: isLoadingUpdate }] = useChangeProfileInfoMutation(
		{
			onCompleted() {
				refetch();
				toast.success(t('successMessage'));
			},
			onError() {
				toast.error(t('errorMessage'));
			}
		}
	);

	const onSubmit = (data: TypeChangeInfoSchema) => {
		update({ variables: { data } });
	};

	return isLoadingProfile ? (
		<ChangeInfoFormSkeleton />
	) : (
		<FormWrapper heading={t('heading')}>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FormInput
						control={form.control}
						name='username'
						label={t('usernameLabel')}
						placeholder={t('usernamePlaceholder')}
						description={t('usernameDescription')}
						disabled={isLoadingUpdate}
						itemClassName='px-5 pb-3'
					/>
					<Separator className='h-0.5' />
					<FormInput
						control={form.control}
						name='displayName'
						label={t('displayNameLabel')}
						placeholder={t('displayNamePlaceholder')}
						description={t('displayNameDescription')}
						disabled={isLoadingUpdate}
						itemClassName='px-5 py-3'
					/>
					<Separator className='h-0.5' />
					<FormTextarea
						control={form.control}
						name='bio'
						label={t('bioLabel')}
						placeholder={t('bioPlaceHolder')}
						description={t('bioDescription')}
						disabled={isLoadingUpdate}
						itemClassName='px-5 py-3'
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

export function ChangeInfoFormSkeleton() {
	return <Skeleton className='h-52 w-full' />;
}

export default ChangeInfoForm;
