import { useMessages } from '../store';
import { Compare } from './Compare';
import { Box, ink, Mark, red, Scene } from './pictures';

/** An online shop. Changing the receipt breaks the cart when both live in one class. */
export function GodObjectVisual() {
  const t = useMessages().shop;
  const jobs = [t.login, t.cart, t.receipt, t.payment];
  const at = (i: number) => ({ x: 34 + (i % 2) * 154, y: 58 + Math.floor(i / 2) * 64 });
  return (
    <Compare
      text={t}
      bad={{
        picture: (
          <Scene label={t.badResult}>
            <rect x="16" y="14" width="328" height="182" rx="12" fill="#fff" stroke={red} strokeWidth="4" />
            <text x="180" y="42" textAnchor="middle" fontSize="17" fontWeight="700" fill={red}>Manager</text>
            {jobs.map((name, i) => <g key={name}><Box {...at(i)} w={138} h={50} text={name} bad={i === 1} fill={i === 2 ? '#ffd43b' : '#f1f4fa'} size={14} />{i === 1 && <Mark x={at(i).x + 134} y={at(i).y + 4} ok={false} />}</g>)}
          </Scene>
        ),
        result: t.badResult,
        code: [
          { text: 'class Manager {' }, { text: '  login()' }, { text: '  addToCart()', note: t.broken, mood: 'bad' },
          { text: '  sendReceipt()', note: t.changed }, { text: '  checkout()' }, { text: '}' },
        ],
      }}
      good={{
        picture: (
          <Scene label={t.goodResult}>
            {jobs.map((name, i) => {
              const x = 16 + (i % 2) * 170, y = 14 + Math.floor(i / 2) * 96;
              return (
                <g key={name}>
                  <rect x={x} y={y} width="158" height="86" rx="10" fill={i === 2 ? '#ffd43b' : '#fff'} stroke={ink} strokeWidth="2" />
                  <text x={x + 79} y={y + 38} textAnchor="middle" fontSize="15" fontWeight="700" fill={ink}>{name}</text>
                  <text x={x + 79} y={y + 61} textAnchor="middle" fontSize="13" fontFamily="var(--mono)" fill={ink}>{['Customer', 'Cart', 'Receipts', 'Checkout'][i]}</text>
                  <Mark x={x + 146} y={y + 12} ok />
                </g>
              );
            })}
          </Scene>
        ),
        result: t.goodResult,
        code: [
          { text: 'class Customer', note: t.same, mood: 'good' }, { text: 'class Cart', note: t.same, mood: 'good' },
          { text: 'class Receipts', note: t.changed }, { text: 'class Checkout', note: t.same, mood: 'good' },
        ],
      }}
    />
  );
}
