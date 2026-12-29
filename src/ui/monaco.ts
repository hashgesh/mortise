// Only Monaco's TypeScript support is imported; the full package ships more than 80 languages.
// TypeScript support loads these editor features lazily, but their services must be registered before
// the first editor is created. Otherwise suggestions, hover and similar features fail.
import 'monaco-editor/internal/common/workers';
import 'monaco-editor/features/find/register';
import 'monaco-editor/languages/definitions/typescript/register';
export * from 'monaco-editor/editor/editor.api';
export * as typescript from 'monaco-editor/languages/features/typescript/register';
