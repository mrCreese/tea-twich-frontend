import { Pencil } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/common/Button';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/common/Dialog';

import { FindChannelByUsernameQuery } from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import ChangInfoForm from './ChangInfoForm';
import ChangeThumbnailForm from './ChangeThumbnailForm';

type Props = {
	channel: FindChannelByUsernameQuery['findChannelByUsername'];
};

export default function StreamSettings({ channel }: Props) {
	const t = useTranslations('stream.settings');
	const { user } = useCurrent();

	const isOwnerChannel = user?.id === channel.id;

	if (!isOwnerChannel) return null;

	return (
		<Dialog>
			<DialogTrigger
				render={
					<Button variant={'ghost'} size={'icon'}>
						<Pencil className='size-5' />
					</Button>
				}
			/>
			<DialogContent className={'max-w-xl'}>
				<DialogHeader>
					<DialogTitle>{t('heading')}</DialogTitle>
				</DialogHeader>
				<ChangeThumbnailForm stream={channel.stream} />
				<ChangInfoForm stream={channel.stream} />
			</DialogContent>
		</Dialog>
	);
}
