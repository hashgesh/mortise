import { useMessages } from '../store';
import { Compare } from './Compare';
import { gray, green, ink, Mark, red, Screen } from './pictures';

/** The map service is down. In the good design, another one takes its place. */
export function DipVisual() {
  const t = useMessages().taxi;
  const picture = (works: boolean, label: string) => (
    <Screen label={label} fill={works ? '#cfe8c9' : '#d3d6dd'}>
      {works ? (
        <>
          <path d="M50 66h260M50 122h260M108 22v132M196 22v132M268 22v132" stroke="#fff" strokeWidth="13" />
          <path d="M108 122h88V66h72" fill="none" stroke="#2440d8" strokeWidth="5" strokeLinejoin="round" />
          <path d="M268 66c-15-17-15-34 0-34s15 17 0 34z" fill={red} stroke={ink} strokeWidth="2" /><circle cx="268" cy="45" r="4" fill="#fff" />
          <path d="M86 126v-13l8-2 6-11h20l7 11 7 3v12z" fill="#ffd43b" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          <path d="M96 110l5-7h7v7zM112 103h6l5 7h-11z" fill="#fff" /><path d="M104 100v-6h10v6z" fill={ink} />
          <circle cx="98" cy="127" r="5.5" fill={ink} /><circle cx="123" cy="127" r="5.5" fill={ink} />
        </>
      ) : (
        <>
          <path d="M138 70l28-10 28 10 28-10v52l-28 10-28-10-28 10z" fill="#fff" stroke={gray} strokeWidth="3" strokeLinejoin="round" />
          <path d="M166 60v52M194 70v52" stroke={gray} strokeWidth="3" />
          <Mark x={222} y={112} ok={false} r={15} />
          <text x="180" y="44" textAnchor="middle" fontSize="13" fontWeight="600" fill={ink}>{t.noMap}</text>
        </>
      )}
      <path d="M50 150h260v32a6 6 0 0 1-6 6H56a6 6 0 0 1-6-6z" fill={works ? green : red} />
      <text x="180" y="174" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">{works ? t.coming : t.noTaxi}</text>
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'class TaxiApp {' }, { text: '  map = new CityMap()', note: t.down, mood: 'bad' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [
          { text: 'class TaxiApp { constructor(map: Maps) }', mood: 'good' }, { text: 'class CityMap implements Maps', note: t.down },
          { text: 'class BackupMap implements Maps', note: t.inUse, mood: 'good' },
        ],
      }}
    />
  );
}
