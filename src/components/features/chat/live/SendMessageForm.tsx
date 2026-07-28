import { Field } from '@base-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { SendHorizonal } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/common/Button';
import {
	Form,
	FormControl,
	FormField,
	FormItem
} from '@/components/ui/common/Form';
import { Textarea } from '@/components/ui/common/Textarea';
import EmojiPicker from '@/components/ui/elements/EmojiPicker';

import {
	type FindChannelByUsernameQuery,
	useSendChatMessageMutation
} from '@/graphql/generated/output';

import {
	type TypeSendMessageShema,
	sendMessageShema
} from '@/shemas/chat/send-message.schema';

type Props = {
	channel: FindChannelByUsernameQuery['findChannelByUsername'];
	isDisabled: boolean;
};

function SendMessageForm({ channel, isDisabled }: Props) {
	const t = useTranslations('stream.chat.sendMessage');

	const form = useForm<TypeSendMessageShema>({
		resolver: zodResolver(sendMessageShema),
		defaultValues: { text: '' }
	});

	const { isValid } = form.formState;

	const [send, { loading: isloadingSend }] = useSendChatMessageMutation({
		onError() {
			toast.error(t('errorMessage'));
		}
	});

	function onSubmit(data: TypeSendMessageShema) {
		send({
			variables: {
				data: { text: data.text, streamId: channel.stream!.id! }
				//"01da7839-de77-475f-97a2-fbfc04b07df1"//
			}
		});
		form.reset();
	}
	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className='mt-3 flex items-center gap-x-4'
			>
				<FormField
					control={form.control}
					name='text'
					render={({ field }) => (
						<FormItem id={'send-message-field'} className='w-60'>
							<FormControl>
								<div className='relative'>
									<Textarea
										className='min-h-12 resize-none pr-8'
										rows={1}
										onInput={e => {
											e.currentTarget.style.height =
												'auto';
											e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
										}}
										onKeyDown={e => {
											if (
												e.key === 'Enter' &&
												!e.shiftKey
											) {
												e.preventDefault();
												form.handleSubmit(onSubmit)();
											}
										}}
										placeholder={t('placeholder')}
										disabled={isDisabled || isloadingSend}
										{...field}
									/>
									<div className='absolute top-2 right-2 cursor-pointer'>
										<EmojiPicker
											onChange={(emoji: string) =>
												field.onChange(
													`${field.value} ${emoji}`
												)
											}
											isDisabled={
												isDisabled || isloadingSend
											}
										/>
									</div>
								</div>
							</FormControl>
						</FormItem>
					)}
				/>
				<Button
					size={'icon'}
					type='submit'
					disabled={isDisabled || !isValid || isloadingSend}
				>
					<SendHorizonal className='size-4' />
				</Button>
			</form>
		</Form>
	);
}

export default SendMessageForm;
