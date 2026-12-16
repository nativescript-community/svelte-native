import { describe, it, expect } from 'vitest';
import { Linter } from 'eslint';
import svelteParser from 'svelte-eslint-parser';
import plugin from '../src/eslint';

function lint(code: string, rule: string) {
    return new Linter().verify(
        code,
        [{ files: ['**/*.svelte'], languageOptions: { parser: svelteParser }, plugins: { 'svelte-native': plugin }, rules: { [`svelte-native/${rule}`]: 'error' } }],
        'Test.svelte'
    );
}

// [rule, code that must be reported, code that must not]
const cases: [string, string, string][] = [
    ['no-reactive-statement', '<script>let a = 1; $: b = a * 2;</script>', '<script>let a = 1; const b = $derived(a * 2);</script>'],
    ['no-export-let', '<script>export let a;</script>', '<script>export const a = 1; export function run() {}</script>'],
    ['no-create-event-dispatcher', "<script>import { createEventDispatcher } from 'svelte';</script>", "<script>import { onMount } from 'svelte';</script>"],
    ['no-event-directive', '<button on:tap={run} />', '<button ontap={run} />'],
    ['no-slot', '<slot />', '{@render children?.()}'],
    ['no-slot', '<div slot="header" />', '<div />'],
    ['no-let-directive', '<Foo let:item>{item}</Foo>', '<Foo>{#snippet children(item)}{item}{/snippet}</Foo>'],
    ['no-let-directive', '<Foo let:item>{item}</Foo>', '<Template let:item>{item}</Template>'],
    ['no-props-globals', '<script>const all = $$props;</script>', '<script>let { ...rest } = $props();</script>'],
    ['no-props-globals', '<script>const rest = $$restProps;</script>', '<script>let { ...rest } = $props();</script>'],
    ['no-module-context', '<script context="module">export const a = 1;</script>', '<script module>export const a = 1;</script>'],
    ['no-svelte-component', '<svelte:component this={view} />', '<View />'],
    ['no-update-hooks', "<script>import { beforeUpdate } from 'svelte';</script>", "<script>import { onMount } from 'svelte';</script>"],
    ['no-update-hooks', "<script>import { afterUpdate } from 'svelte';</script>", "<script>import { onMount } from 'svelte';</script>"]
];

describe('svelte-native eslint plugin', () => {
    for (const [rule, invalid, valid] of cases) {
        it(`${rule} reports ${invalid}`, () => {
            const messages = lint(invalid, rule);
            expect(messages.map((message) => message.ruleId)).toEqual([`svelte-native/${rule}`]);
        });
        it(`${rule} allows ${valid}`, () => {
            expect(lint(valid, rule)).toEqual([]);
        });
    }
});
