import type { ReactElement } from 'react';
import { AbstractFactoryVisual } from './AbstractFactoryVisual';
import { AdapterVisual } from './AdapterVisual';
import { BridgeVisual } from './BridgeVisual';
import { BuilderVisual } from './BuilderVisual';
import { ChainVisual } from './ChainVisual';
import { CommandVisual } from './CommandVisual';
import { CompositeVisual } from './CompositeVisual';
import { DecoratorVisual } from './DecoratorVisual';
import { DipVisual } from './DipVisual';
import { FacadeVisual } from './FacadeVisual';
import { FactoryMethodVisual } from './FactoryMethodVisual';
import { FlyweightVisual } from './FlyweightVisual';
import { GodObjectVisual } from './GodObjectVisual';
import { InterpreterVisual } from './InterpreterVisual';
import { IspVisual } from './IspVisual';
import { IteratorVisual } from './IteratorVisual';
import { LspVisual } from './LspVisual';
import { MediatorVisual } from './MediatorVisual';
import { MementoVisual } from './MementoVisual';
import { ObserverVisual } from './ObserverVisual';
import { OcpVisual } from './OcpVisual';
import { PrototypeVisual } from './PrototypeVisual';
import { ProxyVisual } from './ProxyVisual';
import { SingletonVisual } from './SingletonVisual';
import { SrpVisual } from './SrpVisual';
import { StateVisual } from './StateVisual';
import { StrategyVisual } from './StrategyVisual';
import { TemplateMethodVisual } from './TemplateMethodVisual';
import { VisitorVisual } from './VisitorVisual';

/** The drawn example of each topic. `text` is the key of its messages, which also hold the definition. */
export const examples: Record<string, { View: () => ReactElement; text: 'receipt' | 'payment' | 'player' | 'home' | 'taxi' | 'photo' | 'importer' | 'flight' | 'settings' | 'trip' | 'parking' | 'sensor' | 'shop' | 'note' | 'slides' | 'hotel' | 'mail' | 'storage' | 'reminder' | 'sticker' | 'expense' | 'shopping' | 'order' | 'backup' | 'game' | 'power' | 'party' | 'cook' | 'finder' } | undefined> = {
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
  composite: { View: CompositeVisual, text: 'storage' },
  decorator: { View: DecoratorVisual, text: 'photo' },
  facade: { View: FacadeVisual, text: 'hotel' },
  proxy: { View: ProxyVisual, text: 'mail' },
  bridge: { View: BridgeVisual, text: 'reminder' },
  flyweight: { View: FlyweightVisual, text: 'sticker' },
  'chain-of-responsibility': { View: ChainVisual, text: 'expense' },
  command: { View: CommandVisual, text: 'shopping' },
  interpreter: { View: InterpreterVisual, text: 'finder' },
  iterator: { View: IteratorVisual, text: 'party' },
  mediator: { View: MediatorVisual, text: 'power' },
  memento: { View: MementoVisual, text: 'game' },
  state: { View: StateVisual, text: 'order' },
  'template-method': { View: TemplateMethodVisual, text: 'backup' },
  visitor: { View: VisitorVisual, text: 'cook' },
  strategy: { View: StrategyVisual, text: 'parking' },
  observer: { View: ObserverVisual, text: 'sensor' },
  'god-object': { View: GodObjectVisual, text: 'shop' },
};
