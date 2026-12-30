import type { ReactElement } from 'react';
import { AbstractFactoryVisual } from './AbstractFactoryVisual';
import { AdapterVisual } from './AdapterVisual';
import { BuilderVisual } from './BuilderVisual';
import { DecoratorVisual } from './DecoratorVisual';
import { DipVisual } from './DipVisual';
import { FactoryMethodVisual } from './FactoryMethodVisual';
import { GodObjectVisual } from './GodObjectVisual';
import { IspVisual } from './IspVisual';
import { LspVisual } from './LspVisual';
import { ObserverVisual } from './ObserverVisual';
import { OcpVisual } from './OcpVisual';
import { PrototypeVisual } from './PrototypeVisual';
import { SingletonVisual } from './SingletonVisual';
import { SrpVisual } from './SrpVisual';
import { StrategyVisual } from './StrategyVisual';

/** The drawn example of each topic. `text` is the key of its messages, which also hold the definition. */
export const examples: Record<string, { View: () => ReactElement; text: 'receipt' | 'payment' | 'player' | 'home' | 'taxi' | 'photo' | 'importer' | 'flight' | 'settings' | 'trip' | 'parking' | 'sensor' | 'shop' | 'note' | 'slides' } | undefined> = {
  srp: { View: SrpVisual, text: 'receipt' },
  ocp: { View: OcpVisual, text: 'payment' },
  lsp: { View: LspVisual, text: 'player' },
  isp: { View: IspVisual, text: 'home' },
  dip: { View: DipVisual, text: 'taxi' },
  'factory-method': { View: FactoryMethodVisual, text: 'importer' },
  'abstract-factory': { View: AbstractFactoryVisual, text: 'note' },
  builder: { View: BuilderVisual, text: 'flight' },
  prototype: { View: PrototypeVisual, text: 'slides' },
  singleton: { View: SingletonVisual, text: 'settings' },
  adapter: { View: AdapterVisual, text: 'trip' },
  decorator: { View: DecoratorVisual, text: 'photo' },
  strategy: { View: StrategyVisual, text: 'parking' },
  observer: { View: ObserverVisual, text: 'sensor' },
  'god-object': { View: GodObjectVisual, text: 'shop' },
};
