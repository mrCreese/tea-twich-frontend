import EmptyState from '@/components/ui/common/EmptyState';
import Heading from '@/components/ui/elements/Heading';

import { type FindRandomStreamsQuery } from '@/graphql/generated/output';

import StreamCard from './StreamCard';

type Props = {
	heading?: string;
	streams: FindRandomStreamsQuery['findRandomStreams'];
};

function StreamList({ heading, streams }: Props) {
	if (!streams.length) return <EmptyState />;
	return (
		<>
			{heading && <Heading title={heading} />}
			<div className='mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
				{streams.map((stream, i) => (
					<StreamCard key={i} stream={stream} />
				))}
			</div>
		</>
	);
}

export default StreamList;
