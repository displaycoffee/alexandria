/* Packages */
import { utils as utilsShared, utilsBrowser as utilsBrowserShared } from '@displaycoffee/alexandria/utils';

/* Utils from @displaycoffee/alexandria (common), plus any custom scripts for this project */
export const utils: UtilsType = {
	...utilsShared,
};

export const utilsBrowser: UtilsBrowserType = {
	...utilsBrowserShared,
};
