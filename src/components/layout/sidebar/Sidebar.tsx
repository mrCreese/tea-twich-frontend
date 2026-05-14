'use client';
import { usePathname } from 'next/navigation';

import useSidebar from '@/hooks/useSidebar';

import { DASHBOARD_LINK } from '@/libs/constants/links.constant';

import { cn } from '@/utils/tw-merge';

import DashboardNav from './DashboardNav';
import SidebarHeader from './SidebarHeader';
import UserNav from './UserNav';

function Sidebar() {
	const { isCollapsed } = useSidebar();

	const pathname = usePathname();
	const isDashboardPage = pathname.includes(DASHBOARD_LINK);

	return (
		<aside
			className={cn(
				'border-border bg-card fixed left-0 z-50 mt-19 flex h-full flex-col border-r transition-all duration-100 ease-in-out',
				isCollapsed ? 'w-16' : 'w-64'
			)}
		>
			<SidebarHeader />
			{isDashboardPage ? <DashboardNav /> : <UserNav />}
		</aside>
	);
}

export default Sidebar;
