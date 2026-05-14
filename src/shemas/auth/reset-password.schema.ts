import z from 'zod';

export const resetPasswordShema = z.object({
	email: z.email().min(3)
});

export type TypeResetPasswordShema = z.infer<typeof resetPasswordShema>;
