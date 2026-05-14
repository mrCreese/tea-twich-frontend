import { redirect } from 'next/navigation';

import VerifyAccountForm from '@/components/features/auth/forms/VerifyAccountForm';

import { CREATE_LINK } from '@/libs/constants/links.constant';

type Props = {
	searchParams: Promise<{ token: string }>;
};

async function VerifyAccountPage({ searchParams }: Props) {
	const params = await searchParams;
	if (!params.token) {
		return redirect(CREATE_LINK);
	}
	return <VerifyAccountForm />;
}

export default VerifyAccountPage;
