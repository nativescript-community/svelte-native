import { describe, it, expect } from 'vitest';
import { flushSync, mount } from 'svelte';
import renderer, { FakeNode } from './fake-renderer';
import NativeEventsOuter from './fixtures/NativeEventsOuter.svelte';

// `ontap` / `onlongPress` are plain props: a component hands them to a native element through `...rest`, no dispatcher
function setup(props: Record<string, any>) {
    const root = new FakeNode('fragment');
    mount(NativeEventsOuter as any, { target: root, renderer, props }) as any;
    flushSync();
    return root.elements.find((node) => node.name === 'button')!;
}

describe('native event callbacks passed through a component', () => {
    it('calls the callback with the native event', () => {
        const taps: any[] = [];
        const button = setup({ taps });
        const event = { eventName: 'tap' };
        button.fire('tap', event);
        expect(taps).toEqual([event]);
    });

    it('keeps a camelCase event name', () => {
        const taps: any[] = [];
        const button = setup({ taps });
        button.fire('longPress', { eventName: 'longPress' });
        expect(taps).toEqual(['long:longPress']);
    });

    it('attaches no listener when the component passes undefined', () => {
        const taps: any[] = [];
        const button = setup({ taps, enabled: false });
        expect(button.listeners.tap ?? []).toEqual([]);
        button.fire('tap', { eventName: 'tap' });
        expect(taps).toEqual([]);
    });
});
