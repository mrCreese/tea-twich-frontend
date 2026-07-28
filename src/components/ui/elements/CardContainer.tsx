import type { LucideIcon } from 'lucide-react';
import type { PropsWithChildren, ReactNode } from 'react';
import type { IconType } from 'react-icons';

import { cn } from '@/utils/tw-merge';

import { Card } from '../common/Card';

type Props = {
	heading: string;
	description?: string;
	Icon?: IconType | LucideIcon;
	rightContent?: ReactNode;
	isRightContentFull?: boolean;
};

function CardContainer({
	heading,
	description,
	rightContent,
	children,
	Icon,
	isRightContentFull = false
}: PropsWithChildren<Props>) {
	return (
		<Card className='p-4'>
			<div className='flex items-center justify-between'>
				<div className='flex flex-row items-center gap-x-4'>
					{Icon && (
						<div className='bg-foreground rounded-full p-2.5'>
							<Icon className='sizw-7 text-secondary' />
						</div>
					)}
					<div className='space-y-1'>
						<h2 className='font-semibold tracking-wide'>
							{heading}
						</h2>
						{description && (
							<p className='text-muted-foreground max-w-4xl text-sm'>
								{description}
							</p>
						)}
					</div>
				</div>
				{rightContent && (
					<div
						className={cn(isRightContentFull ? 'ml-6 w-full' : '')}
					>
						{rightContent}
					</div>
				)}
			</div>
			{children && <div className='mt-4'>{children}</div>}
		</Card>
	);
}

export default CardContainer;
