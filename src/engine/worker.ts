import { topicById } from '../content';
import type { Locale } from '../i18n';
import type { Files } from '../content/types';
import { evaluate, type Phase } from './evaluate';

export interface Request { topicId: string; files: Files; phase: Phase; baseline?: Files; locale: Locale }

// Keep console output from user code out of the evaluation.
console.log = console.info = () => {};

self.onmessage = ({ data }: MessageEvent<Request>) => {
  const exercise = topicById(data.topicId, data.locale)?.exercise;
  if (exercise) self.postMessage(evaluate(exercise, data.files, data.phase, data.baseline, data.locale));
};
self.postMessage('ready');
