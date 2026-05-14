'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PropsWithChildren } from 'react';

import LogoImage from '@/components/images/LogoImage';
import { Button } from '@/components/ui/common/Button';
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle
} from '@/components/ui/common/Card';

type Props = {
	heading: string;
	backButtonLabel?: string;
	backButtonHref?: string;
};

function AuthWrapper({
	children,
	heading,
	backButtonHref,
	backButtonLabel
}: PropsWithChildren<Props>) {
	return (
		<div className='flex h-full items-center justify-center'>
			<Card className='w-112.5'>
				<CardHeader className='flex items-center justify-center gap-x-4'>
					<LogoImage />
					<CardTitle>{heading}</CardTitle>
				</CardHeader>
				<CardContent>{children}</CardContent>
				<CardFooter className='-mt-2'>
					{backButtonLabel && backButtonHref && (
						<Button variant={'ghost'} className='w-full'>
							<Link href={backButtonHref}>{backButtonLabel}</Link>
						</Button>
					)}
				</CardFooter>
			</Card>
		</div>
	);
}

export default AuthWrapper;
