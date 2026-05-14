import { PropsWithChildren } from 'react';
import { de } from 'zod/v4/locales';

import { Skeleton } from '../common/Skeleton';
import { Switch } from '../common/Switch';

import CardContainer from './CardContainer';

type Props = {
	heading: string;
	description: string;
	isDisabled?: boolean;
	value: boolean;
	onChange: (value: boolean) => void;
};

export function ToggleCard({
	heading,
	description,
	isDisabled,
	value,
	onChange,
	children
}: PropsWithChildren<Props>) {
	return (
		<CardContainer
			heading={heading}
			description={description}
			rightContent={
				<Switch
					checked={value}
					onCheckedChange={onChange}
					disabled={isDisabled}
				/>
			}
		/>
	);
}

export function ToggleCardSkeleton() {
	return <Skeleton className='mt-6 h-20 w-full' />;
}
