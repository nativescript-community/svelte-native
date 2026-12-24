import { describe, it, expect, vi, beforeEach } from 'vitest';

// The real entrypoint, with only the native host boundary replaced: no device is needed to reproduce the
// launch/create ordering.
const host = vi.hoisted(() => {
    const listeners = new Map<string, Set<() => void>>();
    const state = {
        failRun: false,
        failComponent: false,
        create: undefined as undefined | (() => any),
        unmounted: [] as any[],
        components: [] as any[]
    };
    const Application = {
        launchEvent: 'launch',
        exitEvent: 'exit',
        on(name: string, listener: () => void) {
            if (!listeners.has(name)) listeners.set(name, new Set());
            listeners.get(name)!.add(listener);
        },
        off(name: string, listener: () => void) {
            listeners.get(name)?.delete(listener);
        },
        run(options: { create: () => any }) {
            if (state.failRun) throw new Error('native run failed');
            state.create = options.create;
        }
    };
    return { listeners, state, Application };
});

vi.mock('@nativescript/core', () => ({ Application: host.Application }));
vi.mock('../src/dom', () => ({
    initializeDom() {},
    createElement: (tag: string) => ({ tag, nativeView: { tag }, setAttribute() {} }),
    navigate: ({ props }: any) => {
        if (host.state.failComponent) throw new Error('component failed');
        const component = { props, unmount: () => host.state.unmounted.push(component) };
        host.state.components.push(component);
        return component;
    }
}));
vi.mock('../src/dom/renderer', () => ({
    render: (_component: any, { target, props }: any) => {
        if (host.state.failComponent) throw new Error('component failed');
        const component = { props };
        target.firstChild = { nativeElement: { tag: 'root' } };
        host.state.components.push(component);
        return { component, unmount: () => host.state.unmounted.push(component) };
    }
}));

import { svelteNative, svelteNativeNoFrame } from '../src/index';

const emit = (name: string) => {
    for (const listener of [...(host.listeners.get(name) ?? [])]) listener();
};
const count = (name: string) => host.listeners.get(name)?.size ?? 0;
const create = () => host.state.create!();

beforeEach(() => {
    host.listeners.clear();
    Object.assign(host.state, { failRun: false, failComponent: false, create: undefined, unmounted: [], components: [] });
    vi.stubGlobal('window', { document: {} });
    vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe.each([
    ['svelteNative', svelteNative],
    ['svelteNativeNoFrame', svelteNativeNoFrame]
])('%s', (_name, start: (component: any, data: any) => Promise<any>) => {
    it.each(['launch', 'create'])('waits for both launch and creation (%s first)', async (first) => {
        const props = { name: 'Grace' };
        let resolved = false;
        const pending = start({}, props);
        pending.then(() => (resolved = true));

        if (first === 'launch') emit('launch');
        else create();
        await Promise.resolve();
        expect(resolved).toBe(false);

        if (first === 'launch') create();
        else emit('launch');

        const component = await pending;
        expect(component).toBe(host.state.components[0]);
        expect(component.props).toBe(props);
        expect(count('launch')).toBe(0);
        expect(count('exit')).toBe(1);

        emit('launch');
        emit('exit');
        emit('exit');
        expect(host.state.unmounted).toEqual([component]);
        expect(count('exit')).toBe(0);
    });

    it('rejects native run errors and removes listeners', async () => {
        host.state.failRun = true;
        await expect(start({}, {})).rejects.toThrow('native run failed');
        expect(count('launch')).toBe(0);
        expect(count('exit')).toBe(0);
    });

    it('rejects deferred component creation errors', async () => {
        host.state.failComponent = true;
        const pending = start({}, {});
        const settled = pending.catch((error) => error);
        emit('launch');
        expect(create).toThrow('component failed');
        expect(await settled).toMatchObject({ message: 'component failed' });
        expect(count('launch')).toBe(0);
        expect(count('exit')).toBe(0);
    });

    it('rejects an exit before creation instead of resolving without a component', async () => {
        const pending = start({}, {});
        const settled = pending.catch((error) => error);
        emit('launch');
        emit('exit');
        expect(await settled).toMatchObject({ message: expect.stringContaining('exited before') });
        expect(create).toThrow('already exited');
        expect(host.state.components).toHaveLength(0);
        expect(count('launch')).toBe(0);
        expect(count('exit')).toBe(0);
    });

    it('creates a new root when the app starts again in the same process after it exited', async () => {
        const pending = start({}, {});
        emit('launch');
        create();
        const first = await pending;
        emit('exit');
        expect(host.state.unmounted).toEqual([first]);
        expect(count('exit')).toBe(0);

        expect(create).not.toThrow();
        expect(host.state.components).toHaveLength(2);
        expect(host.state.components[1]).not.toBe(first);
        expect(count('exit')).toBe(1);

        emit('exit');
        expect(host.state.unmounted).toEqual([first, host.state.components[1]]);
        expect(count('exit')).toBe(0);
    });

    it('unmounts a created component and rejects if the host exits before launch', async () => {
        const pending = start({}, {});
        const settled = pending.catch((error) => error);
        create();
        emit('exit');
        expect(await settled).toMatchObject({ message: expect.stringContaining('exited before') });
        expect(host.state.unmounted).toEqual(host.state.components);
        expect(count('launch')).toBe(0);
        expect(count('exit')).toBe(0);
    });
});
