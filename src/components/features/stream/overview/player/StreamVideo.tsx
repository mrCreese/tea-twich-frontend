import {
	useConnectionState,
	useRemoteParticipant,
	useTracks
} from '@livekit/components-react';
import { ConnectionState, Track } from 'livekit-client';
import { JSX } from 'react';

import { Skeleton } from '@/components/ui/common/Skeleton';

import type { FindChannelByUsernameQuery } from '@/graphql/generated/output';

import LoadingStream from './LoadingStream';
import OfflineStream from './OfflineStream';
import StreamPlayer from './StreamPlayer';

type Props = {
	channel: FindChannelByUsernameQuery['findChannelByUsername'];
};

export function StreamVideo({ channel }: Props) {
	const tracks = useTracks([Track.Source.Camera, Track.Source.Microphone]);
	const participant = useRemoteParticipant(channel.id);

	const participantTracks = tracks.filter(
		t => t.participant.identity === channel.id
	);

	if (!participant && participantTracks.length > 0) {
		return <LoadingStream />;
	}

	if (!participant) {
		return <OfflineStream channel={channel} />;
	}

	return (
		<div className='group relative mb-6 aspect-video rounded-lg'>
			<StreamPlayer partecipant={participant} />
		</div>
	);
}

export function StreamVideoSkeleton() {
	return (
		<div className='mb-6 aspect-video'>
			<Skeleton className='h-full w-full rounded-lg' />
		</div>
	);
}
