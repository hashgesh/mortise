import { useMessages } from '../store';
import { Compare } from './Compare';
import { Banner, ink, Row, Screen } from './pictures';

/** A ticket price with two discounts. In the bad design, one of them is lost. */
export function SpaghettiVisual() {
  const t = useMessages().ticket;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <text x="64" y="46" fontSize="16" fontWeight="700" fill={ink}>{t.example}</text>
      <Row y={57} name={t.base} value="100" />
      <Row y={88} name={t.member} value={ok ? '−20' : t.lost} bad={!ok} good={ok} />
      <Row y={119} name={t.coupon} value="−10" good />
      <Banner ok={ok} text={`${t.total}: ${ok ? 70 : 90} TL`} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'if (coupon) {' }, { text: '  if (!weekend) … else …' }, { text: '} else {', note: t.nested, mood: 'bad' }, { text: '  if (member) total -= 20' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'total = 100' }, { text: '  - memberDiscount()', note: t.each, mood: 'good' }, { text: '  - couponDiscount()' }, { text: '  + weekendExtra()' }],
      }}
    />
  );
}
