import { useMessages } from '../store';
import { Compare } from './Compare';
import { ink, Mark, red, Screen } from './pictures';

/** A live match cannot skip ahead. In the bad design it inherits the button anyway. */
export function LspVisual() {
  const t = useMessages().player;
  const picture = (works: boolean, label: string) => (
    <Screen label={label} fill="#2b9e6b">
      <g fill="none" stroke="#fff" strokeWidth="2" opacity=".75">
        <path d="M180 22v132M50 50h34v76H50M310 50h-34v76h34" /><circle cx="180" cy="88" r="26" />
      </g>
      {works && <><circle cx="214" cy="76" r="7" fill="#fff" stroke={ink} strokeWidth="2" /><path d="M150 120q30-8 54-36" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 5" /></>}
      <rect x="60" y="32" width="62" height="20" rx="4" fill={red} />
      <text x="91" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{t.live}</text>
      <path d="M50 154h260v28a6 6 0 0 1-6 6H56a6 6 0 0 1-6-6z" fill={ink} />
      <path d="M66 163v16M74 163v16" stroke="#fff" strokeWidth="4" />
      <path d="M92 171h144" stroke={red} strokeWidth="4" strokeLinecap="round" /><circle cx="236" cy="171" r="6" fill="#fff" />
      {!works && (
        <>
          <rect x="256" y="160" width="46" height="22" rx="5" fill="#ffd43b" />
          <text x="279" y="176" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>+10</text>
          <rect x="84" y="64" width="192" height="62" rx="8" fill="#fff" stroke={red} strokeWidth="2" />
          <Mark x={108} y={95} ok={false} r={13} />
          <text x="130" y="91" fontSize="14" fontWeight="700" fill={red}>{t.stopped}</text>
          <text x="130" y="109" fontSize="12" fill={ink}>{t.why}</text>
        </>
      )}
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [
          { text: 'class Video { play() skip() }' }, { text: 'class Live extends Video {' },
          { text: '  skip() { throw … }', note: t.promise, mood: 'bad' }, { text: '}' },
        ],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [
          { text: 'class Playable { play() }' }, { text: 'class Video extends Playable { skip() }' },
          { text: 'class Live extends Playable', note: t.noSkip, mood: 'good' },
        ],
      }}
    />
  );
}
