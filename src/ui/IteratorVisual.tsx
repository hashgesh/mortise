import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Scene } from './pictures';

const pages = [['Ada', 'Deniz'], ['Can', 'Elif'], ['Mert']];

/** Contacts on three pages. In the bad design, only the first page gets an invitation. */
export function IteratorVisual() {
  const t = useMessages().party;
  const picture = (all: boolean, label: string) => (
    <Scene label={label}>
      {pages.map((names, p) => (
        <g key={p} transform={`translate(${14 + p * 114} 24)`}>
          <rect width="104" height="140" rx="7" fill="#fff" stroke={ink} strokeWidth="2.5" />
          <path d="M0 26h104" stroke={ink} strokeWidth="2" />
          <text x="52" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>{t.page} {p + 1}</text>
          {names.map((name, i) => {
            const invited = all || p === 0;
            return (
              <g key={name} transform={`translate(8 ${34 + i * 52})`}>
                <rect width="88" height="46" rx="5" fill={invited ? '#d8f3e3' : '#ffe3e3'} />
                <text x="9" y="28" fontSize="13" fontWeight="600" fill={ink}>{name}</text>
                {invited
                  ? <g transform="translate(54 14)"><rect width="26" height="18" rx="2" fill="#ffd43b" stroke={ink} strokeWidth="1.6" /><path d="M0 1l13 10L26 1" fill="none" stroke={ink} strokeWidth="1.6" /></g>
                  : <path d="M60 17l12 12M72 17l-12 12" stroke={red} strokeWidth="3" strokeLinecap="round" />}
              </g>
            );
          })}
        </g>
      ))}
      {all && [0, 1].map((p) => <path key={p} d={`M${112 + p * 114} 180h28m-8-6l8 6-8 6`} fill="none" stroke={green} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />)}
      <text x="180" y={all ? 202 : 190} textAnchor="middle" fontSize="16" fontWeight="700" fill={all ? green : red}>{all ? '5 / 5' : '2 / 5'}</text>
      <Mark x={342} y={26} ok={all} />
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'for (name of pages[0])', note: t.first, mood: 'bad' }, { text: '  invite(name)' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'for (name of contacts)', note: t.every, mood: 'good' }, { text: '  invite(name)' }],
      }}
    />
  );
}
