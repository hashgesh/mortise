import { useMessages } from '../store';
import { Compare } from './Compare';
import { Banner, ink, Row, Screen } from './pictures';

/** An order with two periods. In the bad design, both were changed instead of one. */
export function MagicNumbersVisual() {
  const t = useMessages().returns;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <text x="64" y="50" fontSize="16" fontWeight="700" fill={ink}>{t.title}</text>
      <Row y={68} name={t.period} value={`30 ${t.days}`} good />
      <Row y={106} name={t.arrives} value={`${ok ? 14 : 30} ${t.days}`} bad={!ok} />
      <Banner ok={ok} text={ok ? `${t.arrives}: 14 ${t.days}` : t.was} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'if (days <= 30)' }, { text: "'Arrives in ' + 30", note: t.which, mood: 'bad' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'RETURN_DAYS = 30', note: t.named, mood: 'good' }, { text: 'DELIVERY_DAYS = 14' }, { text: 'if (days <= RETURN_DAYS)' }],
      }}
    />
  );
}
