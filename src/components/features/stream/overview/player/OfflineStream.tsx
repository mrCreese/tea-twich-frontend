import { WifiOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { CSSProperties } from 'react';

import { Card } from '@/components/ui/common/Card';

import { type FindChannelByUsernameQuery } from '@/graphql/generated/output';

import { getMediaSource } from '@/utils/get-media-source';

type Props = { channel: FindChannelByUsernameQuery['findChannelByUsername'] };

function OfflineStream({ channel }: Props) {
	const t = useTranslations('stream.video');

	const backgroundStyles: CSSProperties = channel.stream?.thumbnailUrl
		? {
				backgroundImage: `url(${getMediaSource(channel.stream.thumbnailUrl)})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center'
			}
		: {};

	return (
		<Card
			className='relative mb-6 flex aspect-video items-center justify-center rounded-lg'
			style={backgroundStyles}
		>
			{channel.stream?.thumbnailUrl && (
				<div className='absolute inset-0 rounded-lg bg-black/60' />
			)}

			<WifiOff className='text-muted-foreground relative z-10 size-12' />

			<p className='relative z-10 mt-3 text-lg text-white'>
				{channel.displayName} {t('offline')}
			</p>
		</Card>
	);
}

export default OfflineStream;
