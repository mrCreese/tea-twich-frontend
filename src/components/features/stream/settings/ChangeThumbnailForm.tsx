import { zodResolver } from '@hookform/resolvers/zod';
import { Trash } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ChangeEvent, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import { Card } from '@/components/ui/common/Card';
import { Form, FormField } from '@/components/ui/common/Form';
import ChannelAvatar from '@/components/ui/elements/ChannelAvatar';
import ConfirmModal from '@/components/ui/elements/ConfirmModal';

import {
	type FindChannelByUsernameQuery,
	useChangeStreamThumbnailMutation,
	useRemoveStreamThumbnailMutation
} from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import { getMediaSource } from '@/utils/get-media-source';

import {
	type TypeUploadFileSchema,
	uploadFileShema
} from '@/shemas/upload-file.shema';

type Props = {
	stream: FindChannelByUsernameQuery['findChannelByUsername']['stream'];
};

function ChangeThumbnailForm({ stream }: Props) {
	const t = useTranslations('stream.settings.thumbnail');
	const { user } = useCurrent();

	const inputRef = useRef<HTMLInputElement>(null);
	const form = useForm<TypeUploadFileSchema>({
		resolver: zodResolver(uploadFileShema),
		values: { file: getMediaSource(stream?.thumbnailUrl) }
	});

	const [update, { loading: isLoadingUpdate }] =
		useChangeStreamThumbnailMutation({
			onCompleted() {
				toast.success(t('successUpdateMessage'));
			},
			onError() {
				toast.error(t('errorUpdateMessage'));
			}
		});
	const [remove, { loading: isLoadingRemove }] =
		useRemoveStreamThumbnailMutation({
			onCompleted() {
				toast.success(t('successRemoveMessage'));
			},
			onError() {
				toast.error(t('errorRemoveMessage'));
			}
		});

	function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0];

		if (file) {
			form.setValue('file', file);
			update({ variables: { thumbnail: file } });
		}
	}

	return (
		<Form {...form}>
			<FormField
				control={form.control}
				name='file'
				render={({ field }) => (
					<>
						<div className='flex items-center space-x-6'>
							{stream?.thumbnailUrl ? (
								<Image
									src={
										field.value instanceof File
											? URL.createObjectURL(field.value)
											: field.value!
									}
									alt={stream.title}
									width={190}
									height={80}
									className='aspect-video rounded-lg'
								/>
							) : (
								<Card className='flex-coll flex h-28 w-full items-center justify-center rounded-lg'>
									<ChannelAvatar channel={user!} />
								</Card>
							)}
							<div className='flex w-full items-center justify-end gap-x-3'>
								<input
									className='hidden'
									type='file'
									ref={inputRef}
									onChange={handleImageChange}
								/>
								<Button
									variant={'secondary'}
									onClick={() => inputRef.current?.click()}
									disabled={
										isLoadingUpdate || isLoadingRemove
									}
								>
									{t('updateButton')}
								</Button>
								{stream?.thumbnailUrl && (
									<ConfirmModal
										heading={t('confirmModal.heading')}
										message={t('confirmModal.message')}
										onConfirm={() => remove()}
									>
										<Button
											variant={'ghost'}
											size={'default'}
											disabled={
												isLoadingRemove ||
												isLoadingUpdate
											}
										>
											<Trash className='size-4' />
										</Button>
									</ConfirmModal>
								)}
							</div>
						</div>
						<p className='text-muted-foreground text-sm'>
							{t('info')}
						</p>
					</>
				)}
			/>
		</Form>
	);
}

export default ChangeThumbnailForm;
