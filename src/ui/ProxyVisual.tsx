import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Screen } from './pictures';

/** An email with three attachments. In the bad design, all of them are downloaded just to show their names. */
export function ProxyVisual() {
  const t = useMessages().mail;
  const files = [['plan.pdf', '1 MB'], [t.film, '900 MB'], [t.album, '600 MB']];
  const picture = (lazy: boolean, label: string) => (
    <Screen label={label}>
      <text x="62" y="44" fontSize="15" fontWeight="700" fill={ink}>{t.subject}</text>
      {files.map(([name, size], i) => {
        const downloaded = !lazy || i === 0;
        return (
          <g key={name} transform={`translate(60 ${54 + i * 31})`}>
            <rect width="240" height="27" rx="5" fill={!lazy && i > 0 ? '#ffe3e3' : '#f1f4fa'} stroke={!lazy && i > 0 ? red : '#c5cede'} />
            <text x="10" y="18" fontSize="13" fill={ink}>{name}</text>
            <text x="196" y="18" textAnchor="end" fontSize="12" fill={!lazy && i > 0 ? red : ink}>{size}</text>
            {downloaded
              ? <text x="222" y="19" textAnchor="middle" fontSize="15" fontWeight="700" fill={i === 0 ? green : red}>✓</text>
              : <path d="M222 6v12M217 13l5 6 5-6" fill="none" stroke={ink} strokeWidth="2" />}
          </g>
        );
      })}
      <rect x="60" y="150" width="240" height="30" rx="5" fill={lazy ? green : red} />
      <text x="180" y="170" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{lazy ? t.used : t.finished}</text>
      <Mark x={298} y={150} ok={lazy} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: "new ServerFile('plan.pdf')", note: t.now }, { text: `new ServerFile('${t.film}')`, note: t.now, mood: 'bad' }, { text: `new ServerFile('${t.album}')`, note: t.now, mood: 'bad' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: `new LazyFile('${t.film}')`, note: t.later, mood: 'good' }, { text: "plan = new LazyFile('plan.pdf')" }, { text: 'plan.open()', note: t.now }],
      }}
    />
  );
}
