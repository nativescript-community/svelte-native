import { describe, it, expect } from 'vitest';
import { NativeCustomEvent } from '../src/dom/svelte/NativeCustomEvent';
import SvelteNativeDocument from '../src/dom/svelte/SvelteNativeDocument';

describe('NativeCustomEvent', () => {
    it('reads CustomEventInit and keeps the native eventName', () => {
        const event = new NativeCustomEvent('input', { detail: 'hello', bubbles: true, cancelable: true, composed: true });
        expect(event).toMatchObject({ type: 'input', eventName: 'input', detail: 'hello', bubbles: true, cancelable: true, composed: true });
    });

    it('only honours preventDefault on a cancelable event', () => {
        const plain = new NativeCustomEvent('x');
        plain.preventDefault();
        expect(plain.defaultPrevented).toBe(false);

        const cancelable = new NativeCustomEvent('x', { cancelable: true });
        cancelable.preventDefault();
        expect(cancelable.defaultPrevented).toBe(true);
    });

    it('document.createEvent returns the same implementation for the initCustomEvent path', () => {
        // the constructor needs the element registry; createEvent does not use the instance
        const event = SvelteNativeDocument.prototype.createEvent.call(null, 'CustomEvent');
        event.preventDefault();
        event.initCustomEvent('change', true, true, 42);
        expect(event).toBeInstanceOf(NativeCustomEvent);
        expect(event).toMatchObject({ type: 'change', eventName: 'change', detail: 42, bubbles: true, cancelable: true, defaultPrevented: false });
    });
});
