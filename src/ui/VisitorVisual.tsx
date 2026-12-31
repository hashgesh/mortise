import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Scene } from './pictures';

/** A recipe and what the phone says for each part. In the bad design, the allergy warning is not read. */
export function VisitorVisual() {
  const t = useMessages().cook;
  const picture = (all: boolean, label: string) => (
    <Scene label={label}>
      <rect x="14" y="14" width="146" height="182" rx="7" fill="#fff" stroke={ink} strokeWidth="2.5" />
      <text x="28" y="40" fontSize="16" fontWeight="700" fill={ink}>{t.title}</text>
      {t.parts.map((part, i) => {
        const silent = !all && i === 0;
        const y = 54 + i * 48;
        return (
          <g key={part}>
            <rect x="22" y={y} width="130" height="38" rx="5" fill={i === 0 ? '#ffd43b' : '#f1f4fa'} />
            <text x="87" y={y + 23.5} textAnchor="middle" fontSize="12.5" fontWeight={i === 0 ? 700 : 400} fill={ink}>{part}</text>
            <g transform={`translate(170 ${y + 19})`} stroke={silent ? red : ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0-4h5l6-6v20l-6-6H0z" fill={silent ? red : ink} />
              {silent ? <path d="M16-5l9 10M25-5l-9 10" /> : <path d="M16-5q4 5 0 10M21-9q7 9 0 18" />}
            </g>
            <rect x="204" y={y} width="142" height="38" rx="8" fill={silent ? '#ffe3e3' : '#fff'} stroke={silent ? red : ink} strokeWidth="2" strokeDasharray={silent ? '5 4' : undefined} />
            <text x="275" y={y + 23.5} textAnchor="middle" fontSize="12.5" fontWeight={i === 0 ? 700 : 400} fill={silent ? red : i === 0 ? green : ink}>{silent ? t.silent : t.spoken[i]}</text>
          </g>
        );
      })}
      <Mark x={344} y={54} ok={all} />
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'if (part is Step)  say(…)' }, { text: 'if (part is Timer) say(…)' }, { text: '// …', note: t.forgotten, mood: 'bad' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'class Reader {' }, { text: '  step(…)' }, { text: '  timer(…)' }, { text: '  allergy(…)', note: t.must, mood: 'good' }, { text: '}' }],
      }}
    />
  );
}
