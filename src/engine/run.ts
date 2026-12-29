import { messages } from '../i18n';
import type { Report } from './evaluate';
import type { Request } from './worker';

const LOAD_TIMEOUT = 60_000;
const RUN_TIMEOUT = 5_000;

/** Runs the code in a separate worker, which is terminated on an infinite loop. */
export function runEvaluation(request: Request): Promise<Report> {
  const t = messages[request.locale];
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    const finish = (act: () => void) => {
      clearTimeout(timer);
      worker.terminate();
      act();
    };
    const fail = (text: string) => finish(() => reject(new Error(text)));
    let timer = setTimeout(() => fail(t.engineLoadFailed), LOAD_TIMEOUT);
    worker.onerror = () => fail(t.engineFailed);
    worker.onmessage = ({ data }) => {
      if (data !== 'ready') return finish(() => resolve(data as Report));
      clearTimeout(timer);
      timer = setTimeout(() => fail(t.timedOut), RUN_TIMEOUT);
      worker.postMessage(request);
    };
  });
}
