import { useMessages } from '../store';
import { Compare } from './Compare';
import { ink, Mark, red, Screen } from './pictures';

/** The map library answers in miles. In the bad design, one of the screens forgets to convert them. */
export function AdapterVisual() {
  const t = useMessages().trip;
  const picture = (right: boolean, label: string) => (
    <Screen label={label}>
      <circle cx="78" cy="44" r="6" fill="#2440d8" />
      <path d="M90 44h150" stroke={ink} strokeWidth="3" strokeDasharray="6 6" />
      <path d="M262 56c-12-14-12-27 0-27s12 13 0 27z" fill={red} stroke={ink} strokeWidth="2" />
      {[[t.distance, right ? '100 km' : '62 km', right], [t.fuel, t.liters, true], [t.time, t.duration, true]].map(([name, value, ok], i) => (
        <g key={i} transform={`translate(62 ${66 + i * 39})`}>
          <rect width="236" height="33" rx="6" fill={ok ? '#f1f4fa' : '#ffe3e3'} stroke={ok ? '#c5cede' : red} strokeWidth={ok ? 1 : 2} />
          <text x="12" y="21" fontSize="13" fill={ok ? ink : red}>{name}</text>
          <text x="204" y="22" textAnchor="end" fontSize="15" fontWeight="700" fill={ok ? ink : red}>{value}</text>
          <Mark x={220} y={16.5} ok={!!ok} r={9} />
        </g>
      ))}
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [
          { text: 'fuel() { routeMiles(…) * 1.609 * 0.07 }' }, { text: 'hours() { routeMiles(…) * 1.609 / 90 }' },
          { text: 'distance() { routeMiles(…) }', note: t.forgotten, mood: 'bad' },
        ],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [
          { text: 'class MileAdapter implements Distances {' }, { text: '  km() { routeMiles(…) * 1.609 }', note: t.once, mood: 'good' }, { text: '}' },
        ],
      }}
    />
  );
}
