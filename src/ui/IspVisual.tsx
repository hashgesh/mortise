import { useMessages } from '../store';
import { Compare } from './Compare';
import { ink, Mark, red, Screen } from './pictures';

/** The remote for a lamp. In the bad design, every device has to offer what a TV offers. */
export function IspVisual() {
  const t = useMessages().home;
  const picture = (names: string[], label: string) => (
    <Screen label={label}>
      <path d="M84 96l-14 52h64l-14-52z" fill="#fff3a6" />
      <path d="M72 96l12-36h36l12 36z" fill="#ffd43b" stroke={ink} strokeWidth="2" />
      <path d="M102 97v50M84 148h36" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <text x="102" y="176" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>{t.lamp}</text>
      {names.map((name, i) => {
        const works = i < 2, y = 105 - (names.length * 38 - 6) / 2 + i * 38;
        return (
          <g key={name} transform={`translate(158 ${y})`}>
            <rect width="140" height="32" rx="6" fill={works ? '#f1f4fa' : '#ffe3e3'} stroke={works ? '#c5cede' : red} strokeWidth={works ? 1 : 2} />
            <text x="12" y="21" fontSize="13" fontWeight="600" fill={works ? ink : red}>{name}</text>
            <Mark x={124} y={16} ok={works} r={9} />
          </g>
        );
      })}
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture([t.power, t.dim, t.channel, t.volume], t.badResult), result: t.badResult,
        code: [
          { text: 'class Lamp implements Device {' }, { text: '  turnOn()' }, { text: '  dim()' },
          { text: '  changeChannel() {}', note: t.empty, mood: 'bad' }, { text: '  setVolume() {}', note: t.empty, mood: 'bad' }, { text: '}' },
        ],
      }}
      good={{
        picture: picture([t.power, t.dim], t.goodResult), result: t.goodResult,
        code: [
          { text: 'interface Power { turnOn() }' }, { text: 'interface Light { dim() }' },
          { text: 'interface Tv { changeChannel() setVolume() }' }, { text: 'class Lamp implements Power, Light', note: t.enough, mood: 'good' },
        ],
      }}
    />
  );
}
