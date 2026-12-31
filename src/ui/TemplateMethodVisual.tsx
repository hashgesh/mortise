import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Scene } from './pictures';

const Photo = ({ x, y, gone }: { x: number; y: number; gone?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="44" height="32" rx="4" fill={gone ? '#ffe3e3' : '#a5d8ff'} stroke={gone ? red : ink} strokeWidth="1.8" strokeDasharray={gone ? '4 3' : undefined} />
    {!gone && <g><circle cx="33" cy="9" r="4" fill="#ffd43b" /><path d="M2 30l13-15 9 9 6-5 12 11z" fill="#37b24d" /></g>}
  </g>
);

/** Photos on a phone and in the cloud after a dropped connection. In the bad design, the phone is already empty. */
export function TemplateMethodVisual() {
  const t = useMessages().backup;
  const picture = (checked: boolean, label: string) => (
    <Scene label={label}>
      <rect x="34" y="12" width="104" height="150" rx="14" fill={ink} />
      <rect x="41" y="20" width="90" height="134" rx="8" fill="#fff" />
      <text x="86" y="37" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>{t.phone}</text>
      {[0, 1, 2].map((i) => <Photo key={i} x={64} y={44 + i * 36} gone={!checked} />)}
      <path d="M150 88h16M194 88h16" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M173 80l14 16M187 80l-14 16" stroke={red} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M238 140a28 28 0 0 1-6-55 42 42 0 0 1 80-9 32 32 0 0 1 6 64z" fill="#fff" stroke={ink} strokeWidth="2.5" />
      <text x="276" y="75" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>{t.cloud}</text>
      <Photo x={254} y={90} />
      <rect x="34" y="172" width="292" height="28" rx="5" fill={checked ? green : red} />
      <text x="46" y="191" fontSize="13" fontWeight="700" fill="#fff">{checked ? t.safe : t.lost}</text>
      <Mark x={312} y={186} ok={checked} />
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'CloudBackup.run() {' }, { text: '  copy()' }, { text: '  // check()', note: t.noCheck, mood: 'bad' }, { text: '  delete()' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'Backup.run() {' }, { text: '  copy()', note: t.only }, { text: '  check()', note: t.stops, mood: 'good' }, { text: '  delete()' }, { text: '}' }],
      }}
    />
  );
}
