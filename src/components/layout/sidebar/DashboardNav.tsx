import {
	Banknote,
	DollarSign,
	KeyRound,
	Medal,
	MessageSquare,
	Settings,
	Users
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import {
	CHAT_LINK,
	FOLLOWERS_LINK,
	KEYS_LINK,
	PREMIUM_LINK,
	SETTINGS_LINK,
	SPONSORS_LINK,
	TRANSACTIONS_LINK
} from '@/libs/constants/links.constant';

import SidebarItem from './SidebarItem';
import type { Route } from './route.interface';

function DashboardNav() {
	const t = useTranslations('layout.sidebar.dashboardNav');

	const routes: Route[] = [
		{
			label: t('settings'),
			href: SETTINGS_LINK,
			icon: Settings
		},
		{
			label: t('keys'),
			href: KEYS_LINK,
			icon: KeyRound
		},
		{
			label: t('chatSettings'),
			href: CHAT_LINK,
			icon: MessageSquare
		},
		{
			label: t('followers'),
			href: FOLLOWERS_LINK,
			icon: Users
		},
		{
			label: t('sponsors'),
			href: SPONSORS_LINK,
			icon: Medal
		},
		{
			label: t('premium'),
			href: PREMIUM_LINK,
			icon: DollarSign
		},
		{
			label: t('transactions'),
			href: TRANSACTIONS_LINK,
			icon: Banknote
		}
	];
	return (
		<div className='space-y-2 px-2 pt-4 lg:pt-0'>
			{routes.map((route, index) => (
				<SidebarItem key={index} route={route} />
			))}
		</div>
	);
}

export default DashboardNav;
