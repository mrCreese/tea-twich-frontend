import { type VariantProps, cva } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { ComponentProps } from 'react';

import { cn } from '@/utils/tw-merge';

const buttonVariants = cva(
	'inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none disabled:pointer-events-none disabled:opacity-50',
	{
		variants: {
			variant: {
				default: 'bg-primary text-primary-foreground',
				outline: 'border border-border bg-background',
				secondary: 'bg-secondary text-secondary-foreground',
				ghost: 'text-accent-foreground hover:bg-accent hover:text-accent-foreground'
			},
			size: {
				default: 'h-10 px-5 py-2 rounded-full',
				icon: 'size-10 rounded-full',
				lgIcon: 'size-14 rounded-full'
			}
		},
		defaultVariants: {
			variant: 'default',
			size: 'default'
		}
	}
);

function Button({
	className,
	variant,
	size,
	asChild = false,
	...props
}: ComponentProps<'button'> &
	VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
	const Comp = asChild ? Slot.Root : 'button';
	return (
		<Comp
			data-slot='button'
			data-variant={variant}
			data-size={size}
			className={cn(buttonVariants({ variant, size, className }))}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
