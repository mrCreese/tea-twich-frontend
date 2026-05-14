import type { DraggableProvided } from '@hello-pangea/dnd';
import { zodResolver } from '@hookform/resolvers/zod';
import { GripVertical, Pencil, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import {
	Form,
	FormControl,
	FormField,
	FormItem
} from '@/components/ui/common/Form';
import { Input } from '@/components/ui/common/Input';
import FormInput from '@/components/ui/shared/FormInput';

import {
	type FindSocialLinksQuery,
	useFindSocialLinksQuery,
	useRemoveSocialLinkMutation,
	useUpdateSocialLinkMutation
} from '@/graphql/generated/output';

import {
	type TypeSocialLinksSchema,
	socialLinksSchema
} from '@/shemas/user/social-links.schema';

type Props = {
	socialLink: FindSocialLinksQuery['findSocialLinks'][0];
	provided: DraggableProvided;
};

function SocialLinkItem({ socialLink, provided }: Props) {
	const t = useTranslations(
		'dashboard.settings.profile.socialLinks.editForm'
	);

	const [eidtingId, setEditingId] = useState<string | null>(null);

	const { refetch } = useFindSocialLinksQuery();

	const form = useForm<TypeSocialLinksSchema>({
		resolver: zodResolver(socialLinksSchema),
		values: {
			title: socialLink.title ?? '',
			url: socialLink.url ?? ''
		}
	});

	const { isValid, isDirty } = form.formState;

	const [update, { loading: isLoadingUpdate }] = useUpdateSocialLinkMutation({
		onCompleted() {
			toggleEditingId(null);
			refetch();
			toast.success(t('successUpdateMessage'));
		},
		onError() {
			toast.error(t('errorUpdateMessage'));
		}
	});
	const [remove, { loading: isLoadingRemove }] = useRemoveSocialLinkMutation({
		onCompleted() {
			refetch();
			toast.success(t('successRemoveMessage'));
		},
		onError() {
			toast.error(t('errorRemoveMessage'));
		}
	});

	function toggleEditingId(id: string | null) {
		setEditingId(id);
	}

	function onSubmit(data: TypeSocialLinksSchema) {
		update({ variables: { id: socialLink.id, data } });
	}

	return (
		<div
			className='border-border bg-background mb-4 flex items-center gap-x-2 rounded-md border text-sm'
			ref={provided.innerRef}
			{...provided.draggableProps}
		>
			<div
				className='border-border border-r-border text-foreground rounded-l-md border-r px-2 py-9 transition'
				{...provided.dragHandleProps}
			>
				<GripVertical className='size-5' />
			</div>
			<div className='space-y-1 px-2'>
				{eidtingId === socialLink.id ? (
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit(onSubmit)}
							className='flex gap-x-6'
						>
							<div className='w-96 space-y-2'>
								<FormField
									control={form.control}
									name={'title'}
									render={({ field }) => (
										<FormItem id={'title-field'}>
											<FormControl>
												<Input
													id={'title-input'}
													placeholder={'YouTube'}
													className={'h-8'}
													type={'string'}
													disabled={
														isLoadingUpdate ||
														isLoadingRemove
													}
													{...field}
												/>
											</FormControl>
										</FormItem>
									)}
								/>
								<FormField
									control={form.control}
									name={'url'}
									render={({ field }) => (
										<FormItem id={'url-field'}>
											<FormControl>
												<Input
													id={'url-input'}
													placeholder={
														'https://youtube.com/'
													}
													className={'h-8'}
													type={'string'}
													disabled={
														isLoadingUpdate ||
														isLoadingRemove
													}
													{...field}
												/>
											</FormControl>
										</FormItem>
									)}
								/>
							</div>
							<div className='flex items-center gap-x-4'>
								<Button
									type='button'
									onClick={() => toggleEditingId(null)}
									variant={'secondary'}
								>
									{t('cancelButton')}
								</Button>
								<Button
									type='submit'
									disabled={
										isLoadingUpdate ||
										isLoadingRemove ||
										!isDirty ||
										!isValid
									}
								>
									{t('submitButton')}
								</Button>
							</div>
						</form>
					</Form>
				) : (
					<>
						<h2 className='text-foreground text-lg font-semibold'>
							{socialLink.title}
						</h2>
						<p className='text-muted-foreground'>
							{socialLink.url}
						</p>
					</>
				)}
			</div>
			<div className='ml-auto flex items-center gap-x-2 pr-4'>
				{eidtingId !== socialLink.id && (
					<Button
						onClick={() => toggleEditingId(socialLink.id)}
						variant={'ghost'}
						size={'icon'}
					>
						<Pencil className='text-muted-foreground size-4' />
					</Button>
				)}
				<Button
					onClick={() => remove({ variables: { id: socialLink.id } })}
					variant={'ghost'}
					size={'icon'}
				>
					<Trash2 className='text-muted-foreground size-4' />
				</Button>
			</div>
		</div>
	);
}

export default SocialLinkItem;
