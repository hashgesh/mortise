// Monaco'nun yalnızca TypeScript desteği alınır; tam paket 80'den fazla dil taşır.
import 'monaco-editor/features/find/register';
import 'monaco-editor/languages/definitions/typescript/register';
export * from 'monaco-editor/editor/editor.api';
export * as typescript from 'monaco-editor/languages/features/typescript/register';
