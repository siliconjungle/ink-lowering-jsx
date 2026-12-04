import {emitScript} from '@ink/web-syntax';
export const lower = unit => emitScript(unit, {target: 'jsx'});
