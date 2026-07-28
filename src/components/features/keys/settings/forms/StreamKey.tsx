import { Eye, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Button } from '@/components/ui/common/Button';
import { Input } from '@/components/ui/common/Input';
import CardContainer from '@/components/ui/elements/CardContainer';
import CopyButton from '@/components/ui/elements/CopyButton';

type Props = { value: string | null | undefined };

function StreamKey({ value }: Props) {
	const t = useTranslations('dashboard.keys.key');

	const [isShow, setIsShow] = useState(false);

	const Icon = isShow ? Eye : EyeOff;
	return (
		<CardContainer
			isRightContentFull={true}
			heading={t('heading')}
			rightContent={
				<div className='flex w-full items-center gap-x-4'>
					<Input
						placeholder={t('heading')}
						value={value ?? ''}
						type={isShow ? 'text' : 'password'}
						disabled
					/>
					<CopyButton value={value} />

					<Button
						variant={'ghost'}
						size={'icon'}
						onClick={() => setIsShow(!isShow)}
					>
						<Icon className='size-5' />
					</Button>
				</div>
			}
		/>
	);
}

export default StreamKey;
