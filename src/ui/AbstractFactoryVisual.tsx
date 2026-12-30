import { useMessages } from '../store';
import { Compare } from './Compare';
import { ink, Mark, red, Screen } from './pictures';

/** A note whose heading and list must be in the same format. In the bad design, the list arrives as raw HTML. */
export function AbstractFactoryVisual() {
  const t = useMessages().note;
  const raw = ['<ul>', ...t.items.map((item) => `<li>${item}</li>`), '</ul>'];
  const heading = <text x="66" y="52" fontSize="19" fontWeight="700" fill={ink}>{t.title}</text>;
  return (
    <Compare
      text={t}
      bad={{
        picture: (
          <Screen label={t.badResult}>
            {heading}
            <rect x="60" y="66" width="240" height="112" rx="6" fill="#ffe3e3" stroke={red} strokeWidth="2" />
            {raw.map((line, i) => <text key={i} x="70" y={86 + i * 20} fontSize="13" fontFamily="var(--mono)" fill={red}>{line}</text>)}
            <Mark x={298} y={70} ok={false} />
          </Screen>
        ),
        result: t.badResult,
        code: [
          { text: "heading() { '# …' }", note: t.updated }, { text: "bullets() { '<ul> …' }", note: t.forgotten, mood: 'bad' },
        ],
      }}
      good={{
        picture: (
          <Screen label={t.goodResult}>
            {heading}
            {t.items.map((item, i) => (
              <g key={item}>
                <circle cx="72" cy={82 + i * 32} r="4" fill={ink} />
                <text x="86" y={87.5 + i * 32} fontSize="16" fill={ink}>{item}</text>
              </g>
            ))}
            <Mark x={292} y={46} ok />
          </Screen>
        ),
        result: t.goodResult,
        code: [
          { text: 'class MarkdownParts {', mood: 'good' }, { text: '  heading()', note: t.match, mood: 'good' }, { text: '  bullets()', note: t.match, mood: 'good' }, { text: '}', mood: 'good' },
          { text: 'new Report(new MarkdownParts())' },
        ],
      }}
    />
  );
}
