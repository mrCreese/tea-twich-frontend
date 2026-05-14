import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import { cn } from '@/utils/tw-merge';

const Input = React.forwardRef<
	React.ElementRef<typeof InputPrimitive>,
	React.ComponentPropsWithoutRef<typeof InputPrimitive>
>(({ className, type, ...props }, ref) => {
	return (
		<InputPrimitive
			ref={ref}
			type={type}
			data-slot='input'
			className={cn(
				'border-border bg-input file:text-foreground placeholder:text-muted-foreground focus:border-primary flex h-10 w-full rounded-md border px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
				className
			)}
			{...props}
		/>
	);
});

Input.displayName = 'Input';

export { Input };
