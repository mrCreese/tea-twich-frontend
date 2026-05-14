import React, { ReactNode } from 'react';
import { Control, FieldPath, FieldValues } from 'react-hook-form';

import {
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel
} from '../common/Form';
import { Input } from '../common/Input';
import { Textarea } from '../common/Textarea';

type Props<T extends FieldValues> = {
	control: Control<T>;
	name: FieldPath<T>;
	label: string;
	placeholder?: string;
	type?: string;
	description?: string;
	disabled: boolean;
	children?: ReactNode;
	itemClassName?: string;
};

function FormTextarea<T extends FieldValues>({
	description,
	control,
	name,
	label,
	placeholder,
	disabled,
	type = 'text',
	children,
	itemClassName = ''
}: Props<T>) {
	const id = `field-${name}`;
	return (
		<FormField
			control={control}
			name={name}
			render={({ field }) => (
				<FormItem id={id} className={itemClassName}>
					{children !== undefined ? (
						<div className='flex items-center justify-between'>
							<FormLabel htmlFor={id}>{label}</FormLabel>
							{children}
						</div>
					) : (
						<FormLabel htmlFor={id}>{label}</FormLabel>
					)}
					<FormControl>
						<Textarea
							id={id}
							disabled={disabled}
							placeholder={placeholder}
							{...field}
						/>
					</FormControl>
					<FormDescription id={`${id}-description`}>
						{description}
					</FormDescription>
				</FormItem>
			)}
		/>
	);
}

export default FormTextarea;
