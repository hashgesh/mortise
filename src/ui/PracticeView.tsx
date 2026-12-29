import { lazy, Suspense, useState } from 'react';
import type { Files, Topic } from '../content/types';
import type { Check, Report } from '../engine/evaluate';
import { runEvaluation } from '../engine/run';
import { markPracticed, saveWork, useMessages, useStore, type Workspace } from '../store';

const CodeEditor = lazy(() => import('./CodeEditor'));

export function PracticeView({ topic }: { topic: Topic }) {
  const ex = topic.exercise!;
  const { locale, work: saved } = useStore();
  const t = useMessages();
  const work: Workspace = saved[topic.id] ?? { files: ex.files, phase: 1, done: false };
  const [active, setActive] = useState(ex.core.file);
  const [report, setReport] = useState<Report>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [hints, setHints] = useState(0);
  const [newFile, setNewFile] = useState<string>();
  const [nameError, setNameError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const save = (patch: Partial<Workspace>) => saveWork(topic.id, { ...work, ...patch });
  const setFiles = (files: Files) => {
    save({ files, done: false });
    setReport(undefined);
  };
  const clear = () => { setReport(undefined); setError(''); setConfirmReset(false); };

  async function run() {
    setBusy(true);
    clear();
    try {
      const result = await runEvaluation({ topicId: topic.id, files: work.files, phase: work.phase, baseline: work.baseline, locale });
      setReport(result);
      if (result.passed && work.phase === 2) {
        save({ done: true });
        markPracticed(topic.id);
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function addFile() {
    const name = (newFile ?? '').trim().replace(/\.ts$/, '') + '.ts';
    if (!/^[A-Za-z][\w-]*\.ts$/.test(name)) return setNameError(t.badFileName);
    if (Object.keys(work.files).some((f) => f.toLowerCase() === name.toLowerCase())) return setNameError(t.fileExists);
    setFiles({ ...work.files, [name]: '' });
    setActive(name);
    setNewFile(undefined);
    setNameError('');
  }

  function removeFile() {
    const { [active]: _, ...rest } = work.files;
    setFiles(rest);
    setActive(ex.core.file);
  }

  return (
    <>
      <section className="brief" tabIndex={0}>
        <h2 className="title">{ex.title}</h2>
        <ol className="phases">
          <li aria-current={work.phase === 1 ? 'step' : undefined}>{t.phase1}</li>
          <li aria-current={work.phase === 2 ? 'step' : undefined}>{t.phase2}</li>
        </ol>
        {work.phase === 1 ? <p>{ex.brief}</p> : (
          <div className="request">
            <b>{t.productTeam} “{ex.change.request}”</b>
            <p>{ex.change.detail}</p>
            <p>{t.keepCore(ex.core.file)}</p>
          </div>
        )}
        <h2>{t.rules}</h2>
        <ul>{ex.rules.map((r) => <li key={r}>{r}</li>)}</ul>
        <h2>{t.hints}</h2>
        <ol>{ex.hints.slice(0, hints).map((h) => <li key={h}>{h}</li>)}</ol>
        {hints < ex.hints.length && <button onClick={() => setHints(hints + 1)}>{hints ? t.moreHint : t.showHint}</button>}
      </section>

      <section className="bench" aria-label={t.code}>
        <div className="files">
          {Object.keys(work.files).map((f) => <button key={f} aria-pressed={f === active} onClick={() => setActive(f)}>{f}</button>)}
          {newFile === undefined ? <button onClick={() => setNewFile('')}>{t.newFile}</button> : (
            <form onSubmit={(e) => { e.preventDefault(); addFile(); }}>
              <input id="new-file" autoFocus aria-label={t.fileName} placeholder={t.fileExample} value={newFile} onChange={(e) => setNewFile(e.target.value)} />
              <button>{t.add}</button>
              <button type="button" onClick={() => { setNewFile(undefined); setNameError(''); }}>{t.cancel}</button>
            </form>
          )}
        </div>
        {nameError && <p className="problem" role="alert">{nameError}</p>}
        <Suspense fallback={<div className="editor loading">{t.editorLoading}</div>}>
          <CodeEditor files={work.files} active={active} onChange={(file, code) => setFiles({ ...work.files, [file]: code })} />
        </Suspense>
        <div className="actionbar">
          <button id="evaluate" title="F5" className="primary" disabled={busy} onClick={run}>{busy ? t.evaluating : t.evaluate}</button>
          {!ex.locked.includes(active) && !(active in (ex.change.files ?? {})) && <button onClick={removeFile}>{t.deleteFile(active)}</button>}
          {work.phase === 2 && <button onClick={() => { save({ phase: 1, files: work.baseline!, baseline: undefined, done: false }); setActive(ex.core.file); clear(); }}>{t.backToPhase1}</button>}
          {confirmReset ? (
            <>
              <span>{t.resetWarning}</span>
              <button onClick={() => { saveWork(topic.id, { files: ex.files, phase: 1, done: false }); setActive(ex.core.file); clear(); }}>{t.resetYes}</button>
              <button onClick={() => setConfirmReset(false)}>{t.cancel}</button>
            </>
          ) : <button onClick={() => setConfirmReset(true)}>{t.reset}</button>}
        </div>

        <div className="results" aria-live="polite" hidden={!error && !report && !work.done}>
          {error && <p className="problem">{error}</p>}
          {report && (
            <>
              <h2>{report.passed ? (work.phase === 1 ? t.phase1Passed : t.phase2Passed) : t.notYet}</h2>
              <div className="checks">
                <Checks title={t.behavior} items={report.tests} />
                <Checks title={t.structure} items={report.structure} />
              </div>
              {report.changes.length > 0 && (
                <>
                  <h3>{t.touched}</h3>
                  <ul className="changes">{report.changes.map((c) => <li key={c.file} data-status={c.status}><code>{c.file}</code> {t.status[c.status]}</li>)}</ul>
                </>
              )}
              {report.passed && work.phase === 1 && (
                <p className="row">
                  <button className="primary" onClick={() => { const files = { ...work.files, ...ex.change.files }; save({ phase: 2, files, baseline: files }); clear(); }}>{t.takeRequest}</button>
                  <span>{t.realTest}</span>
                </p>
              )}
            </>
          )}
          {work.done && (
            <div className="debrief">
              <h2>{ex.debrief.title}</h2>
              {ex.debrief.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function Checks({ title, items }: { title: string; items: Check[] }) {
  const t = useMessages();
  return (
  <div>
    <h3>{title}</h3>
    <ul>
      {items.map((c) => (
        <li key={c.name} className={c.ok ? 'ok' : 'fail'}>
          <span>{c.ok ? t.pass : t.fail}</span>
          <div>{c.name}{c.detail && <small>{c.detail}</small>}</div>
        </li>
      ))}
    </ul>
  </div>
);
}
