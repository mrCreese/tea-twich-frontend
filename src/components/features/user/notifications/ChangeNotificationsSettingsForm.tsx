'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Form, FormField } from '@/components/ui/common/Form';
import {
	ToggleCard,
	ToggleCardSkeleton
} from '@/components/ui/elements/ToggleCard';

import { useChangeNotificationsSettingsMutation } from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import { TELEGRAM_BOT } from '@/libs/constants/links.constant';

import {
	TypeChangeNotificationsSettingsSchema,
	changeNotificationsSettingsSchema
} from '@/shemas/user/change-notifications-settings.schema';

function ChangeNotificationsSettingsForm() {
	const t = useTranslations('dashboard.settings.notifications');

	const { user, isLoadingProfile, refetch } = useCurrent();

	const form = useForm<TypeChangeNotificationsSettingsSchema>({
		resolver: zodResolver(changeNotificationsSettingsSchema),
		values: {
			siteNotifications:
				user?.notificationSettings?.siteNotifications ?? false,
			telegramNotifications:
				user?.notificationSettings?.telegramNotifications ?? false
		}
	});

	const [update, { loading: isLoadingUpdate }] =
		useChangeNotificationsSettingsMutation(/* {
			onCompleted(data) {
				refetch();
				toast.success(t('successMessage'));

				if (data.changeNotificationSettings.telegramAuthToken) {
					window.open(
						`${TELEGRAM_BOT}${data.changeNotificationSettings.telegramAuthToken}`,
						'_blank'
					);
				}
			}
		} */);

	function onChange(
		field: keyof TypeChangeNotificationsSettingsSchema,
		value: boolean
	) {
		form.setValue(field, value);

		update({
			variables: { data: { ...form.getValues(), [field]: value } },
			onCompleted(data) {
				refetch();
				toast.success(t('successMessage'));

				// apre telegram SOLO se hai cliccato telegram
				if (
					field === 'telegramNotifications' &&
					value &&
					data.changeNotificationSettings.telegramAuthToken
				) {
					window.open(
						`${TELEGRAM_BOT}${data.changeNotificationSettings.telegramAuthToken}`,
						'_blank'
					);
				}
			}
		});
	}

	return isLoadingProfile ? (
		Array.from({ length: 2 }).map((_, index) => (
			<ToggleCardSkeleton key={index} />
		))
	) : (
		<Form {...form}>
			<FormField
				control={form.control}
				name='siteNotifications'
				render={({ field }) => (
					<ToggleCard
						heading={t('siteNotifications.heading')}
						description={t('siteNotifications.description')}
						value={field.value}
						isDisabled={isLoadingUpdate}
						onChange={value => onChange('siteNotifications', value)}
					/>
				)}
			/>
			<FormField
				control={form.control}
				name='telegramNotifications'
				render={({ field }) => (
					<ToggleCard
						heading={t('telegramNotifications.heading')}
						description={t('telegramNotifications.description')}
						value={field.value}
						isDisabled={isLoadingUpdate}
						onChange={value =>
							onChange('telegramNotifications', value)
						}
					/>
				)}
			/>
		</Form>
	);
}

export default ChangeNotificationsSettingsForm;
