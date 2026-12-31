import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Scene } from './pictures';

/** A game when it was saved and after it was loaded. In the bad design, the coins are gone. */
export function MementoVisual() {
  const t = useMessages().game;
  const picture = (complete: boolean, label: string) => (
    <Scene label={label}>
      {[t.saved, t.loaded].map((title, i) => {
        const lost = i === 1 && !complete;
        return (
          <g key={title} transform={`translate(${16 + i * 172} 0)`}>
            <text x="78" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill={ink}>{title}</text>
            <rect y="38" width="156" height="152" rx="10" fill={ink} />
            <rect x="7" y="45" width="142" height="138" rx="5" fill="#22b8cf" />
            <path d="M7 158h142v20a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5z" fill="#37b24d" />
            <path d="M118 158v-46l22 9-22 10" fill="#ff6b6b" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
            <g transform="translate(46 128)" stroke={ink} strokeWidth="1.8"><rect x="-11" y="-6" width="22" height="24" rx="5" fill="#b197fc" /><circle cy="-14" r="10" fill="#ffd8a8" /><path d="M-6 18v12M6 18v12" strokeWidth="4" /></g>
            <rect x="14" y="52" width="66" height="22" rx="4" fill="#fff" />
            <text x="47" y="67.5" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={ink}>{t.level} 7</text>
            <rect x="86" y="52" width="56" height="22" rx="4" fill={lost ? '#ffe3e3' : '#fff'} stroke={lost ? red : 'none'} strokeWidth="2" />
            <circle cx="98" cy="63" r="6" fill="#ffd43b" stroke={ink} strokeWidth="1.5" />
            <text x="136" y="67.5" textAnchor="end" fontSize="12.5" fontWeight="700" fill={lost ? red : i === 1 ? green : ink}>{lost ? 0 : 350}</text>
          </g>
        );
      })}
      <Mark x={338} y={44} ok={complete} />
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'menu.save(game) {' }, { text: '  level = game.level', note: t.noCoins, mood: 'bad' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'menu.save(game) {' }, { text: '  saves.push(game.save())', note: t.itself, mood: 'good' }, { text: '}' }, { text: 'game.load(saves.last)', note: t.box }],
      }}
    />
  );
}
