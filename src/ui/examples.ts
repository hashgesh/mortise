import type { ReactElement } from 'react';
import { DecoratorVisual } from './DecoratorVisual';
import { DipVisual } from './DipVisual';
import { IspVisual } from './IspVisual';
import { LspVisual } from './LspVisual';
import { OcpVisual } from './OcpVisual';
import { SrpVisual } from './SrpVisual';

/** Topics that have a definition and a drawn example so far. `text` is the key of their messages. */
export const examples: Record<string, { View: () => ReactElement; text: 'receipt' | 'payment' | 'player' | 'home' | 'taxi' | 'photo' } | undefined> = {
  srp: { View: SrpVisual, text: 'receipt' },
  ocp: { View: OcpVisual, text: 'payment' },
  lsp: { View: LspVisual, text: 'player' },
  isp: { View: IspVisual, text: 'home' },
  dip: { View: DipVisual, text: 'taxi' },
  decorator: { View: DecoratorVisual, text: 'photo' },
};
