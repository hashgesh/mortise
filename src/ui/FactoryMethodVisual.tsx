import { useMessages } from '../store';
import { Compare } from './Compare';
import { Box, ink, Mark, red, Scene } from './pictures';

/** Importing a file takes three steps. Only the middle one depends on the kind of file. */
export function FactoryMethodVisual() {
  const t = useMessages().importer;
  const flow = <path d="M96 60h20M244 60h20" stroke={ink} strokeWidth="3" />;
  return (
    <Compare
      text={t}
      bad={{
        picture: (
          <Scene label={t.badResult}>
            {flow}
            <Box x={14} y={42} w={82} h={36} text={t.open} />
            <rect x="116" y="18" width="128" height="172" rx="8" fill="#fff" stroke={red} strokeWidth="2" />
            <text x="180" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill={red}>{t.which}</text>
            {['CSV', t.lines, 'Excel'].map((name, i) => <Box key={name} x={130} y={52 + i * 44} w={100} h={34} text={name} bad />)}
            <Box x={264} y={42} w={82} h={36} text={t.clean} bad />
            <Mark x={340} y={42} ok={false} />
          </Scene>
        ),
        result: t.badResult,
        code: [
          { text: 'run(text) {' }, { text: "  if (format === 'csv') …" }, { text: "  if (format === 'lines') …" },
          { text: "  if (format === 'excel') …", note: t.added, mood: 'bad' }, { text: '}' },
        ],
      }}
      good={{
        picture: (
          <Scene label={t.goodResult}>
            {flow}
            <Box x={14} y={42} w={82} h={36} text={t.open} />
            <rect x="116" y="38" width="128" height="44" rx="8" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="6 5" />
            <Box x={264} y={42} w={82} h={36} text={t.clean} />
            <Mark x={340} y={42} ok />
            <path d="M292 126V104H180V90M172 98l8-9 8 9" fill="none" stroke={ink} strokeWidth="3" />
            {['CSV', t.lines, 'Excel'].map((name, i) => <Box key={name} x={18 + i * 112} y={132} w={100} h={38} text={name} fill="#ffd43b" />)}
            <text x="292" y="190" textAnchor="middle" fontSize="12" fontWeight="700" fill={ink}>{t.fresh}</text>
          </Scene>
        ),
        result: t.goodResult,
        code: [
          { text: 'class Importer', note: t.same, mood: 'good' },
          { text: 'class CsvImporter extends Importer' }, { text: 'class ExcelImporter extends Importer {' }, { text: '  createParser() { … }', note: t.added }, { text: '}' },
        ],
      }}
    />
  );
}
