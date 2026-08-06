import {
	useConnectionState,
	useRemoteParticipant
} from '@livekit/components-react';
import { ConnectionState } from 'livekit-client';
import { MessageSquareOff } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Card, CardContent, CardHeader } from '@/components/ui/common/Card';
import { Skeleton } from '@/components/ui/common/Skeleton';

import {
	type FindChannelByUsernameQuery,
	useFindMyFollowingsQuery,
	useFindSponsorsByChannelQuery
} from '@/graphql/generated/output';

import useAuth from '@/hooks/useAuth';
import useCurrent from '@/hooks/useCurrent';

import ChatInfo from './ChatInfo';
import LoadingChat from './LoadingChat';
import MessagesList from './MessagesList';
import SendMessageForm from './SendMessageForm';

type Props = {
	channel: FindChannelByUsernameQuery['findChannelByUsername'];
	isChatEnabled: boolean;
	isChatFollowersOnly: boolean;
	isChatPremiumFollowersOnly: boolean;
};

function LiveChat({
	channel,
	isChatEnabled,
	isChatFollowersOnly,
	isChatPremiumFollowersOnly
}: Props) {
	const t = useTranslations('stream.chat');
	const connectionState = useConnectionState();
	const { isAuthenticated } = useAuth();

	const { user, isLoadingProfile } = useCurrent();
	const { data: followingsData, loading: isLoadingFollowings } =
		useFindMyFollowingsQuery({ skip: !isAuthenticated });

	const followings = followingsData?.findMyFollowings ?? [];

	const { data: sponsrsData, loading: isLoadingSponsors } =
		useFindSponsorsByChannelQuery({
			variables: { channelId: channel.id }
		});

	const sponsors = sponsrsData?.findSponsorsByChannel ?? [];

	const isOwnerChannel = user?.id === channel.id;

	const isFollower = followings.some(
		following => following.followingId === channel.id
	);
	const isSponsor = sponsors.some(sponsor => sponsor.user.id === user?.id);

	const partecipant = useRemoteParticipant(channel.id);

	const isOnline =
		partecipant && connectionState === ConnectionState.Connected;

	const isDisabled =
		!isOnline ||
		!isAuthenticated ||
		!isChatEnabled ||
		(isChatFollowersOnly && !isFollower && !isOwnerChannel) ||
		(isChatPremiumFollowersOnly && !isSponsor && !isOwnerChannel);

	if (
		connectionState === ConnectionState.Connecting ||
		isLoadingProfile ||
		isLoadingFollowings ||
		isLoadingSponsors
	) {
		return <LoadingChat />;
	}

	return (
		<Card className='flex h-[82%] w-full flex-col overflow-y-auto lg:fixed lg:w-[21.5%] xl:mt-0'>
			<CardHeader className='bord border-b text-center text-lg'>
				{t('heading')}
			</CardHeader>
			<CardContent className='flex h-full flex-col overflow-y-auto p-4'>
				{isOnline ? (
					<>
						<MessagesList channel={channel} />
						<ChatInfo
							isOwnerChannel={isOwnerChannel}
							isFollower={isFollower}
							isSponsor={isSponsor}
							isChatEnabled={isChatEnabled}
							isChatFollowersOnly={isChatFollowersOnly}
							isChatPremiumFollowersOnly={
								isChatPremiumFollowersOnly
							}
						/>
						<SendMessageForm
							channel={channel}
							isDisabled={isDisabled}
						/>
					</>
				) : (
					<div className='flex h-full flex-col items-center justify-center'>
						<MessageSquareOff className='text-muted-foreground size-10' />
						<h2 className='mt-3 text-xl font-medium'>
							{t('unavailable')}
						</h2>
						<p className='text-muted-foreground mt-1 w-full text-center'>
							{t('unavailableMessage')}
						</p>
					</div>
				)}
			</CardContent>
		</Card>
	);
}

export default LiveChat;

export function LiveChatSkeleton() {
	return (
		<Skeleton className='fixed my-8 flex h-[82%] w-[21.5%] flex-col xl:mt-0' />
	);
}
