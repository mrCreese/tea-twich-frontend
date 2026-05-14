import type { ComponentProps } from 'react';

import { cn } from '@/utils/tw-merge';

function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
	return (
		<textarea
			data-slot='textarea'
			className={cn(
				`border-border bg-input placeholder:text-muted-foreground disabled:bg-input/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 focus:border-primary flex field-sizing-content max-h-16 min-h-16 w-full rounded-lg border px-2.5 py-2 text-sm transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm`,
				className
			)}
			{...props}
		/>
	);
}

export { Textarea };
