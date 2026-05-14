import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/common/Dialog';
import { Form } from '@/components/ui/common/Form';
import FormInputOTP from '@/components/ui/shared/FormInputOtp';

import {
	useEnableTotpMutation,
	useGenerateTotpSecretQuery
} from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import {
	type TypeEnableTotpSchema,
	enableTotpSchema
} from '@/shemas/user/change-totp.schema';

function EnableTotp() {
	const [isOpen, setIsopen] = useState(false);
	const t = useTranslations('dashboard.settings.account.twoFactor.enable');

	const { refetch } = useCurrent();

	const { data, loading: isLoadingGenerate } = useGenerateTotpSecretQuery();
	const twoFactor = data?.generateTotpSecret;

	const form = useForm<TypeEnableTotpSchema>({
		resolver: zodResolver(enableTotpSchema),
		defaultValues: { pin: '' }
	});

	const { isValid } = form.formState;

	const [enable, { loading: isLoadingEnable }] = useEnableTotpMutation({
		onCompleted() {
			refetch();
			setIsopen(false);
			toast.success(t('successMessage'));
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	function onSubmit(data: TypeEnableTotpSchema) {
		enable({
			variables: {
				data: { secret: twoFactor?.secret ?? '', pin: data.pin }
			}
		});
	}

	return (
		<Dialog open={isOpen} onOpenChange={setIsopen}>
			<DialogTrigger render={<Button>{t('trigger')}</Button>} />
			<DialogContent className={'sm:max-w-md'}>
				<DialogHeader>
					<DialogTitle>{t('heading')}</DialogTitle>
				</DialogHeader>
				<Form {...form}>
					<form
						className='flex flex-col gap-4'
						onSubmit={form.handleSubmit(onSubmit)}
					>
						<div className='flex flex-col items-center justify-center gap-4'>
							<span className='text-muted-foreground text-sm'>
								{twoFactor?.qrcodeUrl
									? t('qrInstructions')
									: ''}
							</span>
							<img
								src={twoFactor?.qrcodeUrl}
								alt='QR'
								className='rounded-lg'
							/>
						</div>
						<div className='flex flex-col gap-2'>
							<span className='text-muted-foreground text-center text-sm'>
								{twoFactor?.secret
									? t('secretCodeLabel') + twoFactor.secret
									: ''}
							</span>
						</div>
						<FormInputOTP
							control={form.control}
							name='pin'
							type='text'
							label={t('pinLabel')}
							description={t('pinDescription')}
						/>
						<DialogFooter>
							<Button
								type='submit'
								disabled={
									!isValid ||
									isLoadingGenerate ||
									isLoadingEnable
								}
							>
								{t('submitButton')}
							</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
}

export default EnableTotp;
