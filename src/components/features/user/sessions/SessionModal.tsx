//import { Map, Placemark, YMaps } from '@pbe/react-yandex-maps';
// cercare alternativa al yandex-map
import { useTranslations } from 'next-intl';
import { ReactElement } from 'react';

import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/common/Dialog';

import type { FindSessionsByUserQuery } from '@/graphql/generated/output';

import { formatDate } from '@/utils/format-date';

type Props = {
	session: FindSessionsByUserQuery['findSessionByUser'][0];
	children: ReactElement;
};

export default function SessionModal({ session, children }: Props) {
	const t = useTranslations('dashboard.settings.sessions.sessionModal');
	const center = [
		session.metadata.location.latitude,
		session.metadata.location.longitude
	];
	return (
		<Dialog>
			<DialogTrigger render={children} />
			<DialogContent>
				<DialogTitle className={'text-xl'}>{t('heading')}</DialogTitle>
				<div className='space-y-3'>
					<div className='flex items-center'>
						<span className='font-medium'>{t('device')}</span>
						<span className='text-muted-foreground ml-2'>
							{`${session.metadata.device.browser}, ${session.metadata.device.os}`}
						</span>
					</div>
					<div className='flex items-center'>
						<span className='font-medium'>{t('location')}</span>
						<span className='text-muted-foreground ml-2'>
							{`${session.metadata.location.country}, ${session.metadata.location.city}`}
						</span>
					</div>
					<div className='flex items-center'>
						<span className='font-medium'>{t('ipAdress')}</span>
						<span className='text-muted-foreground ml-2'>
							{`${session.metadata.ip}`}
						</span>
					</div>
					<div className='flex items-center'>
						<span className='font-medium'>{t('createdAt')}</span>
						<span className='text-muted-foreground ml-2'>
							{formatDate(session.createdAt, true)}
						</span>
					</div>
				</div>
				{/* 		<YMaps>
					<div style={{ width: '100%', height: '300px' }}>
						<Map
							defaultState={{ center, zoom: 11 }}
							width='100%'
							height='100%'
						>
							<Placemark geometry={center} />
						</Map>
					</div>
				</YMaps> */}
			</DialogContent>
		</Dialog>
	);
}
