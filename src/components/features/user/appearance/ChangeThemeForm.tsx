'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Form, FormField } from '@/components/ui/common/Form';
import { ToggleCard } from '@/components/ui/elements/ToggleCard';

import {
	TypeChangeThemeSchema,
	changeThemeSchema
} from '@/shemas/user/change-theme.schema';

function ChangeThemeForm() {
	const t = useTranslations('dashboard.settings.appearance.theme');
	const { setTheme, theme } = useTheme();

	const form = useForm<TypeChangeThemeSchema>({
		resolver: zodResolver(changeThemeSchema),
		values: { theme: theme === 'dark' ? 'dark' : 'light' }
	});

	useEffect(() => {
		form.setValue('theme', theme === 'dark' ? 'dark' : 'light');
	}, [theme, form]);

	console.log(form.getValues());

	function onChange(value: boolean) {
		const newThema = value ? 'dark' : 'light';

		setTheme(newThema);
		form.setValue('theme', newThema);
		toast.success(t('successMessage'));
	}

	return (
		<Form {...form}>
			<FormField
				control={form.control}
				name='theme'
				render={({ field }) => (
					<ToggleCard
						heading={t('heading')}
						description={t('description')}
						value={field.value === 'dark'}
						onChange={onChange}
					/>
				)}
			/>
		</Form>
	);
}

export default ChangeThemeForm;
