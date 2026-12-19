import { describe, it, expect } from 'vitest';
import { flushSync, mount } from 'svelte';
import renderer, { FakeNode } from './fake-renderer';
import BareAttributes from './fixtures/BareAttributes.svelte';

describe('attributes without a value', () => {
    it('reach the renderer as true', () => {
        const root = new FakeNode('fragment');
        mount(BareAttributes as any, { target: root, renderer });
        flushSync();
        const page = root.elements[0];
        const label = page.elements[0];
        expect(page.attrs.actionBarHidden).toBe(true);
        expect(label.attrs.textWrap).toBe(true);
        expect(label.attrs.text).toBe('a');
    });
});
