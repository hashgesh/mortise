import { useMessages } from '../store';
import { Compare } from './Compare';
import { ink, Mark, red, Screen } from './pictures';

/** QR joins the payment methods. In the bad design, the edit breaks paying by card. */
export function OcpVisual() {
  const t = useMessages().payment;
  const picture = (cardWorks: boolean, label: string) => (
    <Screen label={label}>
      <text x="64" y="46" fontSize="14" fontWeight="700" fill={ink}>{t.title}</text>
      {([[t.card, cardWorks], [t.transfer, true], [t.qr, true]] as const).map(([name, ok], i) => (
        <g key={name} transform={`translate(62 ${56 + i * 42})`}>
          <rect width="236" height="36" rx="6" fill={ok ? '#f1f4fa' : '#ffe3e3'} stroke={ok ? '#c5cede' : red} strokeWidth={ok ? 1 : 2} />
          <g transform="translate(10 8)" fill="none" stroke={ink} strokeWidth="2">
            {i === 0 && <><rect width="28" height="20" rx="3" /><path d="M0 7h28" strokeWidth="4" /></>}
            {i === 1 && <path d="M2 6h22l-5-5M26 14H4l5 5" />}
            {i === 2 && <path d="M4 1h7v7H4zM17 1h7v7h-7zM4 13h7v7H4zM17 13h3v3h-3zM22 18h3" />}
          </g>
          <text x="50" y="23" fontSize="14" fontWeight="600" fill={ok ? ink : red}>{name}</text>
          {i === 2 && <><rect x="150" y="9" width="48" height="18" rx="9" fill="#ffd43b" /><text x="174" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill={ink}>{t.fresh}</text></>}
          {!ok && <text x="204" y="23" textAnchor="end" fontSize="12" fill={red}>{t.down}</text>}
          <Mark x={219} y={18} ok={ok} />
        </g>
      ))}
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [
          { text: 'pay(method) {' }, { text: "  if (method === 'card') …", note: t.broken, mood: 'bad' },
          { text: "  if (method === 'transfer') …" }, { text: "  if (method === 'qr') …", note: t.added }, { text: '}' },
        ],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [
          { text: 'class Card { pay() }', note: t.same, mood: 'good' }, { text: 'class Transfer { pay() }', note: t.same, mood: 'good' },
          { text: 'class Qr { pay() }', note: t.added },
        ],
      }}
    />
  );
}
