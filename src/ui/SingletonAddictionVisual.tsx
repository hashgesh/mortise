import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Scene } from './pictures';

const Person = ({ x, y, fill }: { x: number; y: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`} fill={fill} stroke={ink} strokeWidth="2" strokeLinejoin="round">
    <circle r="14" /><path d="M-24 42q0-25 24-25t24 25z" />
  </g>
);

/** A message on its way to a group. In the bad design, it arrives under the name of someone else. */
export function SingletonAddictionVisual() {
  const t = useMessages().identity;
  const picture = (ok: boolean, label: string) => (
    <Scene label={label}>
      <text x="62" y="34" textAnchor="middle" fontSize="13" fill={ink}>{t.wrote}</text>
      <Person x={62} y={70} fill="#ffd43b" />
      <text x="62" y="132" textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>Ada</text>
      <path d="M100 90h34m-9-8l9 8-9 8" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="146" y="16" width="198" height="178" rx="14" fill={ink} />
      <rect x="153" y="24" width="184" height="162" rx="8" fill="#fff" />
      <text x="245" y="46" textAnchor="middle" fontSize="14" fontWeight="700" fill={ink}>{t.group}</text>
      <path d="M153 56h184" stroke="#c5cede" strokeWidth="1.5" />
      <rect x="163" y="76" width="164" height="68" rx="10" fill={ok ? '#d8f3e3' : '#ffe3e3'} stroke={ok ? green : red} strokeWidth="2" />
      <text x="175" y="100" fontSize="15" fontWeight="700" fill={ok ? green : red}>{ok ? 'Ada' : 'Deniz'}</text>
      <text x="175" y="126" fontSize="15" fill={ink}>{t.text}</text>
      <text x="163" y="170" fontSize="12.5" fill={ink}>{t.sent}: {ok ? 'Ada' : 'Deniz'}</text>
      <Mark x={325} y={78} ok={ok} />
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'send(text) {' }, { text: '  name = Session.user', note: t.whoever, mood: 'bad' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: "chat = new Chat('Ada')", note: t.owner, mood: 'good' }, { text: 'chat.send(text)' }],
      }}
    />
  );
}
