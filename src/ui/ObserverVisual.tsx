import { useMessages } from '../store';
import { Compare } from './Compare';
import { Box, green, ink, Mark, red, Scene } from './pictures';

/** A hot sensor and those who want to know. In the bad design, the phone is never told. */
export function ObserverVisual() {
  const t = useMessages().sensor;
  const picture = (all: boolean, label: string) => (
    <Scene label={label}>
      <rect x="54" y="28" width="26" height="112" rx="13" fill="#fff" stroke={ink} strokeWidth="2" />
      <path d="M67 60v88" stroke={red} strokeWidth="10" strokeLinecap="round" />
      <circle cx="67" cy="150" r="22" fill={red} stroke={ink} strokeWidth="2" />
      <text x="67" y="194" textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>85 °C</text>
      {[t.screen, t.alarm, t.phone].map((name, i) => {
        const told = all || i < 2, y = 24 + i * 60;
        return (
          <g key={name}>
            <path d={`M100 ${100 + (i - 1) * 14}L204 ${y + 21}`} stroke={told ? green : red} strokeWidth="3" strokeDasharray={told ? undefined : '5 7'} />
            <Box x={210} y={y} w={122} h={42} text={name} bad={!told} size={14} />
            <Mark x={330} y={y + 2} ok={told} />
          </g>
        );
      })}
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [
          { text: 'measured(celsius) {' }, { text: '  screen.show(celsius)' }, { text: '  alarm.check(celsius)' }, { text: '}', note: t.missing, mood: 'bad' },
        ],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [
          { text: 'sensor.subscribe(screen)' }, { text: 'sensor.subscribe(alarm)' }, { text: 'sensor.subscribe(phone)', note: t.enough, mood: 'good' },
        ],
      }}
    />
  );
}
