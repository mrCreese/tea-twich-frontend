import { Control, FieldPath, FieldValues } from 'react-hook-form';

import {
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel
} from '../common/Form';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../common/InputOTP';

type Props<T extends FieldValues> = {
	control: Control<T>;
	name: FieldPath<T>;
	label: string;
	type?: string;
	description?: string;
};

function FormInputOTP<T extends FieldValues>({
	description,
	control,
	name,
	label
}: Props<T>) {
	const id = `field-${name}`;
	return (
		<FormField
			control={control}
			name={name}
			render={({ field }) => (
				<FormItem id={id}>
					<FormLabel htmlFor={id}>{label}</FormLabel>
					<FormControl>
						<InputOTP maxLength={6} {...field}>
							<InputOTPGroup>
								<InputOTPSlot index={0} />
								<InputOTPSlot index={1} />
								<InputOTPSlot index={2} />
								<InputOTPSlot index={3} />
								<InputOTPSlot index={4} />
								<InputOTPSlot index={5} />
							</InputOTPGroup>
						</InputOTP>
					</FormControl>
					<FormDescription id={`${id}-description`}>
						{description}
					</FormDescription>
				</FormItem>
			)}
		/>
	);
}

export default FormInputOTP;
