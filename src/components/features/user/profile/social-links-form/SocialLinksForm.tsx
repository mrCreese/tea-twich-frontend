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

import {
	useCreateSocialLinkMutation,
	useFindSocialLinksQuery
} from '@/graphql/generated/output';

import SocialLinksList from './SocialLinksList';
import {
	type TypeSocialLinksSchema,
	socialLinksSchema
} from '@/shemas/user/social-links.schema';

function SocialLinksForm() {
	const t = useTranslations(
		'dashboard.settings.profile.socialLinks.createForm'
	);
	const { loading: isLoadingLinks, refetch } = useFindSocialLinksQuery();

	const form = useForm<TypeSocialLinksSchema>({
		resolver: zodResolver(socialLinksSchema),
		defaultValues: {
			title: '',
			url: ''
		}
	});

	const [create, { loading: isLoadingCreate }] = useCreateSocialLinkMutation({
		onCompleted() {
			form.reset();
			refetch();
			toast.success(t('successMessage'));
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});
	const { isValid, isDirty } = form.formState;

	const onSubmit = (data: TypeSocialLinksSchema) => {
		create({ variables: { data } });
	};
	return isLoadingLinks ? (
		<SocialLinksFormSkeleton />
	) : (
		<FormWrapper heading={t('heading')}>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FormInput
						control={form.control}
						name='title'
						label={t('titleLabel')}
						placeholder={t('titlePlaceholder')}
						description={t('titleDescription')}
						disabled={isLoadingCreate}
						itemClassName='px-5 pb-3'
					/>
					<Separator className='h-0.5' />
					<FormInput
						control={form.control}
						name='url'
						label={t('urlLabel')}
						placeholder={t('urlPlaceholder')}
						description={t('urlDescription')}
						disabled={isLoadingCreate}
						itemClassName='px-5 py-3'
					/>
					<Separator className='h-0.5' />

					<div className='flex justify-end p-5'>
						<Button
							type='submit'
							disabled={!isValid || !isDirty || isLoadingCreate}
						>
							{t('submitButton')}
						</Button>
					</div>
				</form>
				<SocialLinksList />
			</Form>
		</FormWrapper>
	);
}

export function SocialLinksFormSkeleton() {
	return <Skeleton className='h-72 w-full' />;
}

export default SocialLinksForm;
