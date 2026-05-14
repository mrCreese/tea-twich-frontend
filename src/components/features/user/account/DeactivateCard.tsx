'use client';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/common/Button';
import CardContainer from '@/components/ui/elements/CardContainer';
import ConfirmModal from '@/components/ui/elements/ConfirmModal';

import { DEACTIVATE_LINK } from '@/libs/constants/links.constant';

type Props = {};

function DeactivateCard({}: Props) {
	const t = useTranslations('dashboard.settings.account.deactivation');

	const router = useRouter();

	return (
		<CardContainer
			heading={t('heading')}
			description={t('description')}
			rightContent={
				<div className='flex items-center gap-x-4'>
					<ConfirmModal
						heading={t('confirmModal.heading')}
						message={t('confirmModal.message')}
						onConfirm={() => router.push(DEACTIVATE_LINK)}
					>
						<Button>{t('deactivateButton')}</Button>
					</ConfirmModal>
				</div>
			}
		></CardContainer>
	);
}

export default DeactivateCard;
