'use client';
import { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, Trash } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger
} from '@/components/ui/common/DropDownMenu';
import {
	DataTable,
	DataTableSkeleton
} from '@/components/ui/elements/DataTable';
import Heading from '@/components/ui/elements/Heading';

import {
	type FindMySponsorshipPlansQuery,
	useFindMySponsorshipPlansQuery,
	useRemoveSponsorShipPlanMutation
} from '@/graphql/generated/output';

import useCurrent from '@/hooks/useCurrent';

import { convertPrice } from '@/utils/convert-price';
import { formatDate } from '@/utils/format-date';

import CreatePlanForm from '../forms/CreatePlanForm';

import VerifiedChannelAlert from './VerifiedChannelAlert';

function PlansTable() {
	const t = useTranslations('dashboard.plans');
	const { user } = useCurrent();

	const {
		data,
		loading: isLoadigPlans,
		refetch
	} = useFindMySponsorshipPlansQuery();
	const plans = data?.findMySponsorshipPlans ?? [0];

	const plansColumns: ColumnDef<
		FindMySponsorshipPlansQuery['findMySponsorshipPlans'][0]
	>[] = [
		{
			accessorKey: 'createdAt',
			header: t('columns.date'),
			cell: ({ row }) => formatDate(row.original.createdAt)
		},
		{
			accessorKey: 'title',
			header: t('columns.title'),
			cell: ({ row }) => row.original.title
		},
		{
			accessorKey: 'price',
			header: t('columns.price'),
			cell: ({ row }) => convertPrice(row.original.price)
		},
		{
			accessorKey: 'actions',
			header: t('columns.actions'),

			cell: ({ row }) => {
				const [remove, { loading: isLoadingRemove }] =
					useRemoveSponsorShipPlanMutation({
						onCompleted() {
							refetch();
							toast.success(t('columns.successMessage'));
						},
						onError() {
							toast.error(t('columns.errorMessage'));
						}
					});
				return (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant={'ghost'} className='size-8 p-0'>
								<MoreHorizontal className='size-4' />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent side='right' className='w-auto'>
							<DropdownMenuItem
								className='text-red-500 focus:text-red-500'
								disabled={isLoadingRemove}
								onClick={() =>
									remove({
										variables: { planId: row.original.id }
									})
								}
							>
								<Trash className='mr-2 size-4' />
								{t('columns.remove')}
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				);
			}
		}
	];

	if (!user?.isVerified) {
		return <VerifiedChannelAlert />;
	}
	return (
		<div className='lg:px-10'>
			<div className='block items-center justify-between space-y-3 lg:flex lg:space-y-0'>
				<Heading
					title={t('header.heading')}
					description={t('header.description')}
					size={'lg'}
				/>
				<CreatePlanForm />
			</div>
			<div className='mt-5'>
				{isLoadigPlans ? (
					<DataTableSkeleton />
				) : (
					<DataTable columns={plansColumns} data={plans} />
				)}
			</div>
		</div>
	);
}

export default PlansTable;
