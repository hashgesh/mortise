import { useMessages } from '../store';
import { Compare } from './Compare';
import { Banner, green, ink, red, Row, Screen } from './pictures';

/** A bank account after money came in. In the bad design, the balance is out of date. */
export function PrematureOptimizationVisual() {
  const t = useMessages().bank;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <text x="64" y="48" fontSize="14" fill={ink}>{t.balance}</text>
      <text x="64" y="76" fontSize="25" fontWeight="700" fill={ok ? green : red}>{ok ? '1500' : '1000'} TL</text>
      <Row y={88} name={t.salary} value="+1000" />
      <Row y={119} name={t.refund} value="+500" good />
      <Banner ok={ok} text={ok ? '1000 + 500 = 1500' : '1000 + 500 = 1000 ?'} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'balance() {' }, { text: '  return cached', note: t.stale, mood: 'bad' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'balance() {' }, { text: '  return sum(entries)', note: t.always, mood: 'good' }, { text: '}' }],
      }}
    />
  );
}
