import type { PropsWithChildren } from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '../common/Card';

type Props = { heading: string };

function FormWrapper({ heading, children }: PropsWithChildren<Props>) {
	return (
		<Card>
			<CardHeader className=''>
				<CardTitle className='text-lg'>{heading}</CardTitle>
				<CardContent className='p-0'>{children}</CardContent>{' '}
			</CardHeader>
		</Card>
	);
}

export default FormWrapper;
