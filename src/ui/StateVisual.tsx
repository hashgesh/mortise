import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Screen } from './pictures';

/** An order after pressing cancel. In the bad design, it is shipped and cancelled at once. */
export function StateVisual() {
  const t = useMessages().order;
  const picture = (single: boolean, label: string) => (
    <Screen label={label}>
      <text x="64" y="47" fontSize="16" fontWeight="700" fill={ink}>{t.title}</text>
      <g transform="translate(64 60)">
        <rect width="56" height="46" rx="6" fill="#f1f4fa" />
        <path d="M9 30V17q6 5 11 0l18 10q9 2 9 8H9z" fill="#4dabf7" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" /><path d="M24 25l4-4M30 28l4-4" stroke="#fff" strokeWidth="2" />
        <text x="68" y="20" fontSize="14" fontWeight="600" fill={ink}>{t.shoes}</text>
        <text x="68" y="39" fontSize="13" fill={ink}>900 TL</text>
      </g>
      <g transform="translate(64 117)">
        <rect width="104" height="26" rx="13" fill="#ffd43b" stroke={ink} strokeWidth="1.5" />
        <text x="52" y="17.5" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={ink}>{t.shipped}</text>
        {!single && <g transform="translate(112 0)"><rect width="120" height="26" rx="13" fill="#ffe3e3" stroke={red} strokeWidth="1.5" /><text x="60" y="17.5" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={red}>{t.cancelled}</text></g>}
      </g>
      <rect x="62" y="154" width="236" height="26" rx="5" fill={single ? green : red} />
      <text x="74" y="171.5" fontSize="13" fontWeight="700" fill="#fff">{single ? t.refuse : t.refund}</text>
      <Mark x={284} y={167} ok={single} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'cancel() {', note: t.unchecked, mood: 'bad' }, { text: '  cancelled = true' }, { text: '  if (paid) refund()' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'state = new Shipped()', note: t.says, mood: 'good' }, { text: 'Shipped.cancel() {' }, { text: "  throw 'On its way'" }, { text: '}' }],
      }}
    />
  );
}
