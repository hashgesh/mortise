import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Scene } from './pictures';

const colors = ['#4dabf7', '#ffd43b', '#b197fc', '#69db7c', '#ffa94d'];

/** A yoga room with ten mats. In the bad design, an eleventh person is let in. */
export function AnemicModelVisual() {
  const t = useMessages().yoga;
  const picture = (ok: boolean, label: string) => (
    <Scene label={label}>
      <rect x="14" y="14" width={ok ? 272 : 332} height="142" rx="8" fill="#fff" stroke={ink} strokeWidth="2.5" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${46 + (i % 5) * 52} ${56 + Math.floor(i / 5) * 66})`}>
          <rect x="-20" y="8" width="40" height="13" rx="4" fill="#96f2d7" stroke={ink} strokeWidth="1.5" />
          <circle cy="-21" r="8.5" fill={colors[i % 5]} stroke={ink} strokeWidth="1.8" />
          <path d="M-8-10h16l3 14q8 2 6 8h-34q-2-6 6-8z" fill={colors[i % 5]} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      ))}
      <g transform={`translate(${ok ? 326 : 316} 88)`}>
        <circle cy="-22" r="10" fill={ok ? '#ced4da' : '#ffa8a8'} stroke={ok ? ink : red} strokeWidth="2" />
        <path d="M-11-9h22v24h-5v22h-12v-22h-5z" fill={ok ? '#ced4da' : '#ffa8a8'} stroke={ok ? ink : red} strokeWidth="2" strokeLinejoin="round" />
        <text y="56" textAnchor="middle" fontSize="13" fontWeight="700" fill={ok ? ink : red}>11.</text>
      </g>
      <rect x="14" y="168" width="332" height="28" rx="5" fill={ok ? green : red} />
      <text x="26" y="187" fontSize="13" fontWeight="700" fill="#fff">{ok ? t.full : t.over}</text>
      <Mark x={332} y={182} ok={ok} />
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'webBooking.book(name) {' }, { text: '  yoga.people.add(name)', note: t.none, mood: 'bad' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'webBooking.book(name) {' }, { text: '  yoga.book(name)', note: t.inside, mood: 'good' }, { text: '}' }],
      }}
    />
  );
}
