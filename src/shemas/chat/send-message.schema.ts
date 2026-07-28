import z from 'zod';

export const sendMessageShema = z.object({
	text: z.string().min(1)
});

export type TypeSendMessageShema = z.infer<typeof sendMessageShema>;
