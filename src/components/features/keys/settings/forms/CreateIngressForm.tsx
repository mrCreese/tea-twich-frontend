'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/common/Dialog';
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel
} from '@/components/ui/common/Form';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@/components/ui/common/Select';

import { useCreateIngressMutation } from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import {
	IngressType,
	type TypeCreateIngressSchema,
	createIngressSchema
} from '@/shemas/stream/create-ingress.schema';

function CreateIngressForm() {
	const t = useTranslations('dashboard.keys.createModal');

	const [isOpen, setIsOpen] = useState(false);

	const { refetch } = useCurrent();
	const form = useForm<TypeCreateIngressSchema>({
		resolver: zodResolver(createIngressSchema),
		defaultValues: { ingressType: IngressType.RTMP }
	});

	const [create, { loading: isLoadingCreate }] = useCreateIngressMutation({
		onCompleted() {
			refetch();
			setIsOpen(false);
			toast.success(t('successMessage'));
		},
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	const { isValid } = form.formState;

	function onSubmit(data: TypeCreateIngressSchema) {
		create({ variables: { ingressType: data.ingressType } });
	}

	return (
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
			<DialogTrigger render={<Button>{t('trigger')}</Button>} />
			<DialogContent className={'max-w-100'}>
				<DialogHeader>
					<DialogTitle>{t('heading')}</DialogTitle>
				</DialogHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className='space-y-6'
					>
						<FormField
							control={form.control}
							name='ingressType'
							render={({ field }) => (
								<FormItem id={'ingressType-field'}>
									<FormLabel>
										{t('ingressTypeLabel')}
									</FormLabel>
									<FormControl>
										<Select
											onValueChange={v => {
												field.onChange(Number(v));
											}}
											defaultValue={field.value.toString()}
										>
											<SelectTrigger className='w-full'>
												<SelectValue
													placeholder={t(
														'ingressTypePlaceholder'
													)}
												/>
											</SelectTrigger>
											<SelectContent>
												<SelectItem
													value={IngressType.RTMP.toString()}
													disabled={isLoadingCreate}
												>
													RTMP
												</SelectItem>
												<SelectItem
													value={IngressType.WHIP.toString()}
													disabled={isLoadingCreate}
												>
													WHIP
												</SelectItem>
											</SelectContent>
										</Select>
									</FormControl>
									<FormDescription>
										{t('ingressTypeDescription')}
									</FormDescription>
								</FormItem>
							)}
						/>
						<div className='flex justify-end'>
							<Button disabled={!isValid || isLoadingCreate}>
								{t('submitButton')}
							</Button>
						</div>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
}

export default CreateIngressForm;
