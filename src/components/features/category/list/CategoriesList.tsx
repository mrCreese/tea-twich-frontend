import EmptyState from '@/components/ui/common/EmptyState';
import Heading from '@/components/ui/elements/Heading';

import type { FindRandomCategoriesQuery } from '@/graphql/generated/output';

import CategoryCard from './CategoryCard';

type Props = {
	heading?: string;
	categories: FindRandomCategoriesQuery['findRandomCategories'];
};

function CategoriesList({ heading, categories }: Props) {
	if (!categories.length) return <EmptyState />;
	return (
		<>
			{heading && <Heading title={heading} />}
			<div className='mt-6 grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7'>
				{categories.map((category, i) => (
					<CategoryCard key={i} category={category} />
				))}
			</div>
		</>
	);
}

export default CategoriesList;
