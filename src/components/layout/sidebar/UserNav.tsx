import { Folder, Home, Radio } from 'lucide-react';
import { useTranslations } from 'next-intl';

import {
	CATEGORIES_LINK,
	CHAT_LINK,
	HOME,
	STREAMS_LINK
} from '@/libs/constants/links.constant';

import RecommendedChannels from './RecommendedChannels';
import SidebarItem from './SidebarItem';
import type { Route } from './route.interface';

function UserNav() {
	const t = useTranslations('layout.sidebar.userNav');

	const routes: Route[] = [
		{
			label: t('home'),
			href: HOME,
			icon: Home
		},
		{
			label: t('categories'),
			href: CATEGORIES_LINK,
			icon: Folder
		},
		{
			label: t('streams'),
			href: STREAMS_LINK,
			icon: Radio
		}
	];
	return (
		<div className='space-y-2 px-2 pt-4 lg:pt-0'>
			{routes.map((route, index) => (
				<SidebarItem key={index} route={route} />
			))}
			<RecommendedChannels />
		</div>
	);
}

export default UserNav;
