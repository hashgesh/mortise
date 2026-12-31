import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Screen } from './pictures';

/** A folder with a large video two levels down. In the bad design, the total size leaves it out. */
export function CompositeVisual() {
  const t = useMessages().storage;
  const rows = [[t.holiday, 0, true], ['plan.pdf', 1, false], [t.photos, 1, true], [t.sea, 2, true], ['video.mp4', 3, false]] as const;
  const picture = (right: boolean, label: string) => (
    <Screen label={label}>
      {rows.map(([name, depth, folder], i) => {
        const lost = !right && i === 4;
        return (
          <g key={name} transform={`translate(${60 + depth * 20} ${31 + i * 23})`}>
            {lost && <rect x="-5" y="-4" width="185" height="24" rx="5" fill="#ffe3e3" />}
            {folder
              ? <path d="M0 2h7l3 3h10v11H0z" fill="#ffd43b" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
              : <path d="M3 0h9l5 5v12H3z" fill="#fff" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />}
            <text x="28" y="14" fontSize="13" fontWeight={folder ? 700 : 400} fill={lost ? red : ink}>{name}</text>
            {!folder && <text x={236 - depth * 20} y="14" textAnchor="end" fontSize="13" fill={lost ? red : ink}>{i === 1 ? '12 MB' : '800 MB'}</text>}
          </g>
        );
      })}
      <rect x="60" y="152" width="240" height="29" rx="5" fill={right ? green : red} />
      <text x="72" y="171" fontSize="13" fontWeight="700" fill="#fff">{t.total}</text>
      <text x="264" y="172" textAnchor="end" fontSize="16" fontWeight="700" fill="#fff">{right ? '812 MB' : '12 MB'}</text>
      <Mark x={284} y={166.5} ok={right} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [
          { text: 'for (item of folder.items) {' }, { text: '  if (item is Document) …' }, { text: '  else for (inner of item.items) …' }, { text: '}', note: t.deeper, mood: 'bad' },
        ],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [
          { text: 'class Folder {' }, { text: '  size() {' }, { text: '    sum(item.size())', note: t.same, mood: 'good' }, { text: '  }' }, { text: '}' }, { text: 'holiday.size()' },
        ],
      }}
    />
  );
}
