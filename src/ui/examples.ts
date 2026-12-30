import type { ReactElement } from 'react';
import { DecoratorVisual } from './DecoratorVisual';
import { SrpVisual } from './SrpVisual';

/** Topics that have a definition and a drawn example so far. `text` is the key of their messages. */
export const examples: Record<string, { View: () => ReactElement; text: 'receipt' | 'photo' } | undefined> = {
  srp: { View: SrpVisual, text: 'receipt' },
  decorator: { View: DecoratorVisual, text: 'photo' },
};
