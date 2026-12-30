import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, red, Screen } from './pictures';

/** The same flight search, as a form without labels and as one with them. */
export function BuilderVisual() {
  const t = useMessages().flight;
  const field = (x: number, y: number, w: number, label: string, value: string, known: boolean) => (
    <g key={label + x + y} transform={`translate(${x} ${y})`}>
      <text y="11" fontSize="12" fontWeight="600" fill={known ? ink : red}>{label}</text>
      <rect y="17" width={w} height="28" rx="5" fill={known ? '#f1f4fa' : '#ffe3e3'} stroke={known ? '#c5cede' : red} strokeWidth={known ? 1 : 2} />
      <text x={known ? 10 : w / 2} y="36" textAnchor={known ? undefined : 'middle'} fontSize="14" fontWeight="700" fill={ink}>{value}</text>
    </g>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: (
          <Screen label={t.badResult}>
            {[['IST', 64, 34], ['BER', 184, 34]].map(([v, x, y]) => field(Number(x), Number(y), 112, '?', String(v), false))}
            {['2', '0', 'true', 'false', '0'].map((v, i) => field(64 + i * 47, 104, 44, '?', v, false))}
          </Screen>
        ),
        result: t.badResult,
        code: [{ text: "new FlightSearch('IST', 'BER',", mood: 'bad' }, { text: '  2, 0, true, false, 0)', note: t.guess, mood: 'bad' }],
      }}
      good={{
        picture: (
          <Screen label={t.goodResult}>
            {field(64, 32, 112, t.from, 'IST', true)}
            {field(184, 32, 112, t.to, 'BER', true)}
            {field(64, 84, 112, t.adults, '2', true)}
            {field(184, 84, 112, t.direct, '✓', true)}
            <rect x="64" y="144" width="232" height="32" rx="6" fill={green} />
            <text x="180" y="165" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">{t.search}</text>
          </Screen>
        ),
        result: t.goodResult,
        code: [
          { text: "FlightSearch.between('IST', 'BER')", mood: 'good' }, { text: '  .adults(2)', mood: 'good' },
          { text: '  .directOnly()', mood: 'good' }, { text: '  .build()', mood: 'good' },
        ],
      }}
    />
  );
}
