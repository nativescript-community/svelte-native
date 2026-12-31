import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

// The attributes of the elements are types (src/jsx): a regression only shows when something is type checked against them.
const root = fileURLToPath(new URL('..', import.meta.url));
const fixture = fileURLToPath(new URL('./fixtures/jsx-typings.ts', import.meta.url));

describe('JSX typings', () => {
    it('type checks the supported attributes and rejects the unknown ones', () => {
        const options: ts.CompilerOptions = {
            baseUrl: root,
            module: ts.ModuleKind.ES2020,
            target: ts.ScriptTarget.ES2020,
            moduleResolution: ts.ModuleResolutionKind.Node10,
            noImplicitAny: true,
            skipLibCheck: true,
            noEmit: true,
            types: ['node']
        };
        const program = ts.createProgram([fixture, `${root}src/jsx/svelte-native-jsx-nativescript-core.d.ts`, `${root}src/jsx/shims.d.ts`, `${root}src/ambient.d.ts`], options);
        const diagnostics = ts.getPreEmitDiagnostics(program, program.getSourceFile(fixture));
        const messages = diagnostics.map((d) => `${d.file?.getLineAndCharacterOfPosition(d.start ?? 0).line! + 1}: ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`);
        expect(messages).toEqual([]);
    });
});
