import { Medal } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/common/Dialog';
import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger
} from '@/components/ui/common/Tabs';

import {
	type FindChannelByUsernameQuery,
	useFindSponsorsByChannelQuery,
	useMakePaymentMutation
} from '@/graphql/generated/output';

import useAuth from '@/hooks/useAuth';
import useCurrent from '@/hooks/useCurrent';

import { LOGIN_LINK } from '@/libs/constants/links.constant';

import { convertPrice } from '@/utils/convert-price';

type Props = {
	channel: FindChannelByUsernameQuery['findChannelByUsername'];
};

function SupportButton({ channel }: Props) {
	const t = useTranslations('stream.actions.support');
	const router = useRouter();

	const { isAuthenticated } = useAuth();
	const { user, isLoadingProfile } = useCurrent();

	const { data } = useFindSponsorsByChannelQuery({
		variables: { channelId: channel.id }
	});

	const sponsors = data?.findSponsorsByChannel;

	const [makePayment, { loading: isLoadingMakePayment }] =
		useMakePaymentMutation({
			onCompleted(data) {
				router.push(data.makePayment.url);
			},
			onError() {
				toast.error(t('errorMessage'));
			}
		});

	const isSponsor = sponsors?.some(sponsor => sponsor.user.id === channel.id);
	const isOwnerChannel = user?.id === channel.id;

	if (isOwnerChannel || isLoadingProfile) return null;

	if (isSponsor) {
		return (
			<Button variant={'secondary'} disabled>
				<Medal className={'size-4'} />
				{t('alreadySponsor')}
			</Button>
		);
	}

	if (!isAuthenticated) {
		return (
			<Button onClick={() => router.push(LOGIN_LINK)} variant='secondary'>
				<Medal className='size-4' />
				{t('supportAuthor')}
			</Button>
		);
	}

	return (
		<Dialog>
			<DialogTrigger
				render={
					<Button variant='secondary'>
						<Medal className='size-4' />
						{t('supportAuthor')}
					</Button>
				}
			/>
			<DialogContent className={'max-w-200'}>
				<Tabs
					className={'flex flex-col'}
					defaultValue={channel?.sponsrshipPlans?.[0].id ?? ''}
				>
					<TabsList className='mb-1'>
						{channel.sponsrshipPlans?.map((plan, index) => (
							<TabsTrigger
								key={plan.id}
								value={plan.id}
								className={'text-2xl'}
							>
								{plan.title}
							</TabsTrigger>
						))}
					</TabsList>
					{channel.sponsrshipPlans?.map((plan, index) => (
						<TabsContent key={plan.id} value={plan.id}>
							<DialogTitle className={'text-xl'}>
								{convertPrice(plan.price)}
							</DialogTitle>
							{plan.description && (
								<DialogDescription className={'mt-2 text-sm'}>
									{plan.description}
								</DialogDescription>
							)}
							<Button
								className='mt-3 w-full'
								disabled={isLoadingMakePayment}
								onClick={() =>
									makePayment({
										variables: { planId: plan.id }
									})
								}
							>
								{t('choose')}
							</Button>
						</TabsContent>
					))}
				</Tabs>
			</DialogContent>
		</Dialog>
	);
}

export default SupportButton;
