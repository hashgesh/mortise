import { useMessages } from '../store';
import { Compare } from './Compare';
import { Box, green, ink, red, Scene } from './pictures';

/** A parking machine. In the good design, the tariff is a card that can be swapped. */
export function StrategyVisual() {
  const t = useMessages().parking;
  const machine = (color: string, top: string, bottom: string) => (
    <>
      <rect x="22" y="14" width="150" height="182" rx="12" fill="#2440d8" stroke={ink} strokeWidth="2" />
      <rect x="36" y="28" width="122" height="56" rx="6" fill={color} />
      <text x="97" y="51" textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff">{top}</text>
      <text x="97" y="73" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff">{bottom}</text>
    </>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: (
          <Scene label={t.badResult}>
            {machine(red, t.closed, t.repair)}
            <rect x="36" y="96" width="122" height="88" rx="6" fill="#fff" />
            {[t.hourly, t.daily, t.night].map((name, i) => <Box key={name} x={44} y={100 + i * 28} w={106} h={23} text={name} bad={i === 2} size={12} />)}
            <path d="M190 154l58-48M244 92c-2-18 14-28 28-22l-14 15 11 11 15-14c6 15-6 30-23 27" fill="none" stroke={ink} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
          </Scene>
        ),
        result: t.badResult,
        code: [
          { text: 'fee(hours) {' }, { text: "  if (tariff === 'hourly') …" }, { text: "  if (tariff === 'daily') …" },
          { text: "  if (tariff === 'night') …", note: t.opened, mood: 'bad' }, { text: '}' },
        ],
      }}
      good={{
        picture: (
          <Scene label={t.goodResult}>
            {machine(green, t.tenHours, t.price)}
            <rect x="36" y="112" width="122" height="52" rx="6" fill={ink} />
            <Box x={50} y={122} w={118} h={32} text={t.night} fill="#ffd43b" />
            <path d="M212 138h-30M192 129l-10 9 10 9" fill="none" stroke={ink} strokeWidth="3" />
            {[t.hourly, t.daily].map((name, i) => <Box key={name} x={222} y={96 + i * 48} w={118} h={36} text={name} />)}
          </Scene>
        ),
        result: t.goodResult,
        code: [
          { text: 'class ParkingLot { use(tariff) fee(hours) }', mood: 'good' }, { text: 'lot.use(hourly)' }, { text: 'lot.use(night)', note: t.swapped, mood: 'good' },
        ],
      }}
    />
  );
}
