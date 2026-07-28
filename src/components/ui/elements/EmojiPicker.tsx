import Picker, {
	type EmojiClickData,
	EmojiStyle,
	Theme
} from 'emoji-picker-react';
import { Smile } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';

import { Popover, PopoverContent, PopoverTrigger } from '../common/Popover';

type Props = {
	onChange: (value: string) => void;
	isDisabled: boolean;
};

function EmojiPicker({ onChange, isDisabled }: Props) {
	const t = useTranslations('stream.chat.sendMessage');
	const { theme } = useTheme();
	return (
		<Popover>
			<PopoverTrigger
				className='disabled:cursor-not-allowed'
				disabled={isDisabled}
			>
				<Smile className='size-8' />
			</PopoverTrigger>
			<PopoverContent className='mr-28 mb-4 p-0' side='top'>
				<Picker
					onEmojiClick={(emoji: EmojiClickData) =>
						onChange(emoji.emoji)
					}
					emojiStyle={EmojiStyle.APPLE}
					searchPlaceHolder={t('emojiPlaceholder')}
					theme={theme === 'dark' ? Theme.DARK : Theme.LIGHT}
				/>
			</PopoverContent>
		</Popover>
	);
}

export default EmojiPicker;
