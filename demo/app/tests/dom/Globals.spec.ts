import { describe, it } from 'vitest';
import { View } from '@nativescript/core';
import { assert } from '../helpers/assert';

describe('global shims', () => {
    // svelte skips `instanceof EventTarget` values when it deep reads state; the android runtime has no such global
    it('defines EventTarget and native views are instances of it', () => {
        assert.isFunction(globalThis.EventTarget);
        assert.instanceOf(new View(), globalThis.EventTarget);
    });
});
