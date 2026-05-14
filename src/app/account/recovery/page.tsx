import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import ResetAccountForm from '@/components/features/auth/forms/ResetAccountForm';

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('auth.resetPassword');
	return { title: t('heading') };
}
function ResetPasswordPage() {
	return <ResetAccountForm />;
}

export default ResetPasswordPage;
