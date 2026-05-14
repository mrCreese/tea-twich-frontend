'use client';

import { type PropsWithChildren, useEffect } from 'react';

import useMediaQuery from '@/hooks/useMediaQuery';
import useSidebar from '@/hooks/useSidebar';

import { cn } from '@/utils/tw-merge';

function LayoutContainer({ children }: PropsWithChildren<unknown>) {
	const isMobile = useMediaQuery('(max-width: 1024px)');

	const { isCollapsed, close, open } = useSidebar();

	useEffect(() => {
		if (isMobile) {
			if (!isCollapsed) close();
		} else {
			if (isCollapsed) close();
		}
	}, [isMobile]);

	return (
		<main
			className={cn(
				'mt-19 flex-1 p-8',
				isCollapsed ? 'ml-16' : 'ml-16 lg:ml-64'
			)}
		>
			{children}
		</main>
	);
}

export default LayoutContainer;
