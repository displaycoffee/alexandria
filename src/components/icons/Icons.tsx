/* Styles */
import './styles/icons.scss';

/* Packages */
import { Icon as IconifyIcon } from '@iconify/react';

/* Scripts */
import type { IconsProps } from './scripts/icons-types';
import { icons } from '@/_core/data/icons';

/* Note: icons.ts only holds the icons listed in icons.json, so this works in Server and Client Components */
export const Icon = (props: IconsProps) => {
	const { name, size } = props;
	const iconClass = 'icon-wrapper';

	// Create icon classes
	// Leave the set prefix out of the class (e.g. iconset:sun → icon-wrapper-sun), since a colon isn't valid in a plain class selector
	const iconClasses = [iconClass, `${iconClass}-${name.split(':').pop()}`];
	if (size) iconClasses.push(`${iconClass}-${size}`);

	return (
		<span className={iconClasses.join(' ')}>
			<IconifyIcon icon={icons[name]} ssr className={'icon'} aria-hidden={'true'} focusable={'false'} />
		</span>
	);
};
