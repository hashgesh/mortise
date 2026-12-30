import type { ReactNode } from 'react';
import { useMessages } from '../store';
import { Compare } from './Compare';

type Layer = 'gray' | 'frame' | 'date';

/** Each one takes a picture and gives back a picture, just like the pattern does. */
const add: Record<Layer, (inner: ReactNode) => ReactNode> = {
  gray: (inner) => <g style={{ filter: 'grayscale(1)' }}>{inner}</g>,
  frame: (inner) => <><rect width="200" height="150" fill="#e8590c" /><g transform="translate(16 12) scale(.84)">{inner}</g></>,
  date: (inner) => <>{inner}<text x="190" y="140" textAnchor="end" fontSize="20" fontWeight="700" fill="#ffd43b" stroke="#1d1e24" strokeWidth="4" paintOrder="stroke">29.12.26</text></>,
};

const photo = (
  <>
    <rect width="200" height="150" fill="#8fd3ff" />
    <circle cx="150" cy="38" r="17" fill="#ffd43b" />
    <path d="M0 104 58 40l40 44 26-26 76 62v30H0z" fill="#5b6ee1" />
    <path d="M58 40l-16 18 10 6 8-6 8 7 7-7z" fill="#fff" />
    <path d="M0 112q50-16 100 0t100 0v38H0z" fill="#2b9e6b" />
    <path d="M37 118h6v14h-6z" fill="#7a4a24" />
    <path d="M40 78l12 22h-24zM40 92l15 28h-30z" fill="#14603f" />
  </>
);

const Photo = ({ layers }: { layers: Layer[] }) => (
  <svg viewBox="0 0 200 150" aria-hidden="true">{layers.reduce<ReactNode>((inner, id) => add[id](inner), photo)}</svg>
);

/** Every combination needs its own class. */
const combinations: [string, Layer[]][] = [
  ['Photo', []], ['GrayPhoto', ['gray']], ['FramedPhoto', ['frame']], ['DatedPhoto', ['date']],
  ['GrayFramed', ['gray', 'frame']], ['GrayDated', ['gray', 'date']], ['FramedDated', ['frame', 'date']], ['GrayFramedDated', ['gray', 'frame', 'date']],
];
/** Each feature is one class that goes on top of the previous picture. */
const stack: [string, Layer[]][] = [['Photo', []], ['+ Gray', ['gray']], ['+ Framed', ['gray', 'frame']], ['+ Dated', ['gray', 'frame', 'date']]];

const Album = ({ photos, label }: { photos: [string, Layer[]][]; label: string }) => (
  <div className="album" role="img" aria-label={label}>
    {photos.map(([name, layers]) => <div key={name}><Photo layers={layers} /><code>{name.split(/(?=[A-Z])/).map((word, i) => <span key={i}>{word}<wbr /></span>)}</code></div>)}
  </div>
);

export function DecoratorVisual() {
  const t = useMessages().photo;
  return (
    <Compare
      lead={t.lead}
      rule={t.rule}
      bad={{ picture: <Album photos={combinations} label={t.badResult} />, result: t.badResult, code: [{ text: 'new GrayFramedDated()' }] }}
      good={{ picture: <Album photos={stack} label={t.goodResult} />, result: t.goodResult, code: [{ text: 'new Dated(new Framed(new Gray(new Photo())))' }] }}
    />
  );
}
