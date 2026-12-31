import { useMessages } from '../store';
import { Compare } from './Compare';
import { Cat, green, ink, Mark, red, Scene } from './pictures';

/** A chat full of the same sticker, next to what sits in memory. In the bad design, memory fills up and the app closes. */
export function FlyweightVisual() {
  const t = useMessages().sticker;
  const picture = (shared: boolean, label: string) => (
    <Scene label={label}>
      <rect x="18" y="12" width="150" height="186" rx="14" fill={ink} />
      <rect x="25" y="20" width="136" height="170" rx="8" fill="#fff" />
      <text x="93" y="39" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>{t.chat} · 1000</text>
      {Array.from({ length: 12 }, (_, i) => <Cat key={i} x={48 + (i % 3) * 45} y={64 + Math.floor(i / 3) * 35} size={0.9} />)}
      {!shared && (
        <g>
          <rect x="25" y="44" width="136" height="146" rx="8" fill={ink} opacity="0.55" />
          <rect x="31" y="88" width="124" height="48" rx="6" fill="#fff" stroke={red} strokeWidth="2" />
          <text x="93" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill={red}>{t.closed}</text>
          <text x="93" y="125" textAnchor="middle" fontSize="12" fill={ink}>{t.full}</text>
        </g>
      )}
      <Mark x={161} y={22} ok={shared} />
      <text x="264" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill={ink}>{t.memory}</text>
      <rect x="188" y="44" width="152" height="112" rx="6" fill={shared ? '#fff' : '#ffe3e3'} stroke={shared ? ink : red} strokeWidth="2" />
      {shared ? <Cat x={264} y={103} size={2} /> : Array.from({ length: 24 }, (_, i) => <Cat key={i} x={204 + (i % 6) * 24} y={62 + Math.floor(i / 6) * 27} size={0.7} />)}
      <text x="264" y="184" textAnchor="middle" fontSize="20" fontWeight="700" fill={shared ? green : red}>{shared ? '2 MB' : '2 GB'}</text>
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'class Sticker {' }, { text: "  image = load('cat')", note: t.each, mood: 'bad' }, { text: '  sender' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: "cat = load('cat')", note: t.once, mood: 'good' }, { text: "new Sticker(cat, 'Ada')" }, { text: "new Sticker(cat, 'Deniz')" }],
      }}
    />
  );
}
