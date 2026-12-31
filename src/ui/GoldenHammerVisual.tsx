import { useMessages } from '../store';
import { Compare } from './Compare';
import { Banner, ink, red, Screen } from './pictures';

/** A calendar for a month without a 31st. In the bad design, an appointment is saved on it anyway. */
export function GoldenHammerVisual() {
  const t = useMessages().calendar;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <text x="64" y="44" fontSize="14.5" fontWeight="700" fill={ink}>{t.month}</text>
      <g transform="translate(200 29)">
        <rect width="98" height="21" rx="4" fill={ok ? '#ffe3e3' : '#f1f4fa'} stroke={ok ? red : ink} strokeWidth="1.5" />
        <text x="49" y="15" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={ink}>31.02.2026</text>
      </g>
      {Array.from({ length: 28 }, (_, i) => {
        const cell = i + 6; // February 2026 starts on a Sunday, the last column
        return (
          <g key={i} transform={`translate(${62 + (cell % 7) * 34} ${54 + Math.floor(cell / 7) * 19})`}>
            <rect width="32" height="17" rx="3" fill="#f1f4fa" />
            <text x="16" y="12.8" textAnchor="middle" fontSize="11.5" fill={ink}>{i + 1}</text>
          </g>
        );
      })}
      {!ok && <g transform="translate(266 130)"><rect width="32" height="17" rx="3" fill="#ffe3e3" stroke={red} strokeWidth="1.6" strokeDasharray="4 3" /><text x="16" y="12.8" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={red}>31</text></g>}
      <Banner ok={ok} text={ok ? t.refused : t.saved} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: "date = '31.02.2026'" }, { text: 'regex.test(date)', note: t.shape, mood: 'bad' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: "date = '31.02.2026'" }, { text: 'LocalDate.parse(date)', note: t.knows, mood: 'good' }],
      }}
    />
  );
}
