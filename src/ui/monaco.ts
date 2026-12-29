// Only Monaco's TypeScript support is imported; the full package ships more than 80 languages.
import 'monaco-editor/features/find/register';
import 'monaco-editor/languages/definitions/typescript/register';
export * from 'monaco-editor/editor/editor.api';
export * as typescript from 'monaco-editor/languages/features/typescript/register';
