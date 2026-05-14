import parse from 'html-react-parser';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react/jsx-runtime';

import { Separator } from '@/components/ui/common/Separator';

import {
	useFindNotificationsByUserQuery,
	useFindNotificationsUnreadCountQuery
} from '@/graphql/generated/output';

import getNotificationIcon from '@/utils/get-notification-icon';

function NotificationsList() {
	const t = useTranslations('layout.headerMenu.profileMenu.notifications');

	const { refetch } = useFindNotificationsUnreadCountQuery();

	const { data, loading: isLoadingNotifications } =
		useFindNotificationsByUserQuery({
			onCompleted() {
				refetch();
			}
		});

	const notifications = data?.findNotificationsByUser ?? [];
	return (
		<>
			<h2 className='text-center text-lg font-medium'>{t('heading')}</h2>
			<Separator className='h-0.5' />
			{isLoadingNotifications ? (
				<div className='text-foreground flex items-center justify-center gap-x-2 text-sm'>
					<Loader2 className='size-5 animate-spin' />
					{t('loading')}
				</div>
			) : notifications.length ? (
				notifications.map((notification, i) => {
					const Icon = getNotificationIcon(notification.type);
					return (
						<Fragment key={notification.id}>
							<div className='flex items-center gap-x-3 text-sm'>
								<div className='bg-foreground rounded-full p-2'>
									<Icon className='text-secondary size-6' />
								</div>
								<div>{parse(notification.message)}</div>
							</div>
							{i < notifications.length - 1 && (
								<Separator className='h-0.5' />
							)}
						</Fragment>
					);
				})
			) : (
				<div className='text-muted-foreground text-center'>
					{t('empty')}
				</div>
			)}
		</>
	);
}

export default NotificationsList;
