'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import { Card } from '@/components/ui/common/Card';
import ChannelAvatar from '@/components/ui/elements/ChannelAvatar';
import LiveBadge from '@/components/ui/elements/LiveBadge';

import type { FindProfileQuery } from '@/graphql/generated/output';

import { getRandomColor } from '@/utils/colors';
import { getMediaSource } from '@/utils/get-media-source';

type Props = {
	url: string | null | undefined;
	user: Pick<
		FindProfileQuery['findProfile'],
		'username' | 'avatar' | 'isVerified'
	>;
	isLive: boolean;
};

export default function StreamThumbnail({ user, url, isLive }: Props) {
	const [randomColor, setRandomColor] = useState('');

	useEffect(() => {
		setRandomColor(getRandomColor());
	}, []);

	return (
		<div className='group relative aspect-video cursor-pointer rounded-xl'>
			<div
				className='absolute inset-0 flex items-center justify-center rounded-xl opacity-0 transition-opacity group-hover:opacity-100'
				style={{ backgroundColor: randomColor }}
			/>
			{url ? (
				<Image
					src={getMediaSource(url)}
					alt={user.username}
					fill
					unoptimized
					className='rounded-xl object-cover transition-transform group-hover:translate-x-2 group-hover:-translate-y-2'
				/>
			) : (
				<Card className='flex h-full flex-col items-center justify-center gap-y-4 rounded-xl transition-transform group-hover:translate-x-2 group-hover:-translate-y-2'>
					<ChannelAvatar channel={user} isLive={isLive} />
				</Card>
			)}
			{isLive && (
				<div className='absolute top-2 right-2 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2'>
					<LiveBadge />
				</div>
			)}
		</div>
	);
}
