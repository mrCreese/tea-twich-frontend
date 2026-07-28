import { Info } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import useAuth from '@/hooks/useAuth';

type Props = {
	isOwnerChannel: boolean;
	isFollower: boolean;
	isSponsor: boolean;
	isChatEnabled: boolean;
	isChatFollowersOnly: boolean;
	isChatPremiumFollowersOnly: boolean;
};

function ChatInfo({
	isOwnerChannel,
	isFollower,
	isSponsor,
	isChatEnabled,
	isChatFollowersOnly,
	isChatPremiumFollowersOnly
}: Props) {
	const t = useTranslations('stream.chat.info');

	const { isAuthenticated } = useAuth();

	let message = '';

	if (!isAuthenticated) {
		message = t('authRequired');
	} else if (isOwnerChannel) {
		return null;
	} else if (!isChatEnabled) {
		message = t('chatDisabled');
	} else if (isChatPremiumFollowersOnly && !isSponsor) {
		message = t('premiumFollowersOnly');
	} else if (isChatFollowersOnly && !isFollower) {
		message = t('followersOnly');
	} else {
		return null;
	}

	return (
		<div className='bg-accent text-muted-foreground mt-2 flex h-10 w-full items-center gap-x-2 rounded-md border px-3'>
			<Info className='size-4' />
			<p className='text-sm font-semibold'>{message}</p>
		</div>
	);
}

export default ChatInfo;
