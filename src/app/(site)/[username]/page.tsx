import { print } from 'graphql';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import StreamOverview from '@/components/features/stream/overview/StreamOverview';

import {
	FindChannelByUsernameDocument,
	type FindChannelByUsernameQuery
} from '@/graphql/generated/output';

import { SERVER_URL } from '@/libs/constants/url.constants';

import { getMediaSource } from '@/utils/get-media-source';

type Props = {
	params: Promise<{ username: string }>;
};

async function findChannelByUsername(params: { username: string }) {
	try {
		if (params.username === 'favicon.ico') {
			notFound();
		}

		// safer than .loc?.source.body
		const query = print(FindChannelByUsernameDocument);

		const variables = { username: params.username };

		const response = await fetch(SERVER_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ query, variables })
		});

		const data = await response.json();
		return {
			channel: data?.data
				?.findChannelByUsername as FindChannelByUsernameQuery['findChannelByUsername']
		};
	} catch (error) {
		throw error;
	}
}

export async function generateMetadata(props: {
	params: { username: string };
}): Promise<Metadata> {
	const params = await props.params;
	const { channel } = await findChannelByUsername(params);

	return {
		title: channel.displayName,
		description: channel.bio,
		openGraph: {
			images: [
				{
					url: getMediaSource(channel.avatar),
					alt: channel.username
				}
			]
		}
	};
}

async function ChannelPage(props: Props) {
	const params = await props.params;

	const { channel } = await findChannelByUsername(params);

	if (!channel) {
		notFound();
	}

	return <StreamOverview channel={channel} />;
}

export default ChannelPage;
