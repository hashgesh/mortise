import { useMessages } from '../store';
import { Compare } from './Compare';
import { Box, ink, Mark, red, Scene } from './pictures';

/** A phone that waits for a reminder, next to the classes behind it. In the bad design, one combination has no class. */
export function BridgeVisual() {
  const t = useMessages().reminder;
  const channels = ['SMS', t.mail, t.app];
  const picture = (split: boolean, label: string) => (
    <Scene label={label}>
      <rect x="18" y="14" width="118" height="182" rx="14" fill={ink} />
      <rect x="25" y="22" width="104" height="166" rx="8" fill="#fff" />
      <text x="77" y="68" textAnchor="middle" fontSize="28" fontWeight="700" fill={ink}>10:15</text>
      {split ? (
        <g>
          <rect x="31" y="86" width="92" height="46" rx="6" fill="#ffd43b" stroke={ink} strokeWidth="1.5" />
          <text x="39" y="105" fontSize="13" fontWeight="700" fill={ink}>{t.dentist}</text>
          <text x="39" y="122" fontSize="12" fill={ink}>10:00</text>
        </g>
      ) : <text x="77" y="112" textAnchor="middle" fontSize="12" fill="#5b616e">{t.empty}</text>}
      <Mark x={129} y={24} ok={split} />
      {split ? (
        <g>
          <path d="M238 60H252M238 150H252M252 60V150M252 105H266M266 50V160M266 50h8M266 105h8M266 160h8" stroke={ink} strokeWidth="2" fill="none" />
          <Box x={152} y={43} w={86} text={t.alarm} size={12} />
          <Box x={152} y={133} w={86} text={t.note} size={12} fill="#ffd43b" />
          {channels.map((name, i) => <Box key={name} x={274} y={33 + i * 55} w={74} text={name} size={12} fill={i === 2 ? '#ffd43b' : undefined} />)}
        </g>
      ) : (
        <g>
          {[t.alarm, t.note].map((kind, column) => channels.map((channel, i) => {
            const missing = column === 1 && i === 2;
            return (
              <g key={kind + channel} transform={`translate(${152 + column * 100} ${24 + i * 56})`}>
                <rect width="94" height="46" rx="6" fill={missing ? '#ffe3e3' : '#fff'} stroke={missing ? red : ink} strokeWidth="2" strokeDasharray={missing ? '5 4' : undefined} />
                <text x="47" y="20" textAnchor="middle" fontSize="12" fontWeight="600" fill={missing ? red : ink}>{kind}</text>
                <text x="47" y="36" textAnchor="middle" fontSize="12" fill={missing ? red : ink}>{channel}{missing ? ' ?' : ''}</text>
              </g>
            );
          }))}
        </g>
      )}
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'class ReminderSms { … }' }, { text: 'class ReminderEmail { … }' }, { text: '// ReminderApp', note: t.missing, mood: 'bad' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'Reminder.send(text) {' }, { text: '  channel.deliver(text)', note: t.any, mood: 'good' }, { text: '}' }, { text: 'new Reminder(new App())' }],
      }}
    />
  );
}
