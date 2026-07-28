import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import PlansTable from '@/components/features/sponsorhip/plan/table/PlansTable';

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('dashboard.plans.header');
	return {
		title: t('heading'),
		description: t('description'),
		robots: { index: false, follow: false }
	};
}
function PlansPage() {
	return <PlansTable />;
}

export default PlansPage;
