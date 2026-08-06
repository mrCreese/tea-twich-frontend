import { Skeleton } from '@/components/ui/common/Skeleton';

import type { FindChannelByUsernameQuery } from '@/graphql/generated/output';

import StreamSettings from '../../settings/StreamSettings';

import FollowButton from './FollowButton';
import SharedActions from './SharedActions';
import SupportButton from './SupportButton';

type Props = {
	channel: FindChannelByUsernameQuery['findChannelByUsername'];
};

function StreamActions({ channel }: Props) {
	return (
		<div className='mt-5 items-center space-y-4 space-x-3 lg:mt-0 lg:flex lg:space-y-0'>
			<FollowButton channel={channel} />
			{channel.isVerified && !!channel.sponsrshipPlans?.length && (
				<SupportButton channel={channel} />
			)}
			<StreamSettings channel={channel} />
			<SharedActions channel={channel} />
		</div>
	);
}

export default StreamActions;

export function StreanActionSkeleton() {
	return (
		<div className='mt-6 lg:mt-0'>
			<div className='items-center space-y-4 gap-x-4 lg:flex lg:space-y-0'>
				<Skeleton className='h-10 w-44 rounded-full' />
				<Skeleton className='size-10 rounded-full' />
			</div>
		</div>
	);
}
