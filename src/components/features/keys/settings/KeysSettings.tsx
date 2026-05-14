'use client';

import { useTranslations } from 'next-intl';

import Heading from '@/components/ui/elements/Heading';

import useCurrent from '@/hooks/useCurrent';

import InstructionModal from './InstructionModal';

function KeysSettings() {
	const t = useTranslations('dashboard.keys.header');

	const { user, isLoadingProfile } = useCurrent();

	return (
		<div className='lg:px-10'>
			<div className='block items-center justify-between space-y-3 lg:flex lg:space-y-0'>
				<Heading
					title={t('heading')}
					description={t('description')}
					size={'lg'}
				/>
				<div className='flex items-center gap-x-4'>
					<InstructionModal />
				</div>
			</div>
		</div>
	);
}

export default KeysSettings;
