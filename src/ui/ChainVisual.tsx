import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Scene } from './pictures';

/** Three people with approval limits. In the bad design, the expense stops at someone who may not approve it. */
export function ChainVisual() {
  const t = useMessages().expense;
  const people = [t.lead1, t.manager, t.director];
  const picture = (chain: boolean, label: string) => {
    const stop = chain ? 2 : 1;
    return (
      <Scene label={label}>
        {people.map((name, i) => {
          const skipped = i > stop;
          return (
            <g key={name} transform={`translate(${62 + i * 118} 0)`} opacity={skipped ? 0.4 : 1}>
              <circle cy="124" r="15" fill={['#4dabf7', '#ffd43b', '#b197fc'][i]} stroke={ink} strokeWidth="2" />
              <path d="M-26 168q0-26 26-26t26 26z" fill={['#4dabf7', '#ffd43b', '#b197fc'][i]} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
              <text y="184" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>{name}</text>
              <text y="200" textAnchor="middle" fontSize="12" fill={ink}>{t.limits[i]}</text>
              {i < stop && <path d="M34 134h44m-9-7l9 7-9 7" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
            </g>
          );
        })}
        <g transform={`translate(${62 + stop * 118 - (chain ? 12 : 0)} 12)`}>
          <path d="M-50 0h100v78l-10-6-10 6-10-6-10 6-10-6-10 6-10-6-10 6-10-6-10 6z" fill="#fff" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          <text y="26" textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>{t.amount}</text>
          <g transform="rotate(-6 0 50)">
            <rect x="-45" y="38" width="90" height="24" rx="4" fill="none" stroke={chain ? green : red} strokeWidth="2.5" />
            <text y="54.5" textAnchor="middle" fontSize="12" fontWeight="700" fill={chain ? green : red}>{t.approved}</text>
          </g>
          <Mark x={50} y={2} ok={chain} />
        </g>
      </Scene>
    );
  };
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'amount <= 1_000 → lead' }, { text: 'amount > 1_000 → manager', note: t.all, mood: 'bad' }, { text: 'amount > 20_000 → director', note: t.never, mood: 'bad' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'approve(amount) {' }, { text: '  if (amount <= limit) ok', note: t.own }, { text: '  else next.approve(amount)', note: t.pass, mood: 'good' }, { text: '}' }],
      }}
    />
  );
}
