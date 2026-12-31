import { Application, View } from '@nativescript/core';
import { navigate, ViewNode, createElement, initializeDom, FrameElement, NativeElementNode } from './dom';
import { DocumentNode } from './dom/basicdom';
import { render } from './dom/renderer';

// Override this function as the default is currently resetting entire content on NativeScript
global.__onLiveSyncCore = () => {
    Application.getRootView()?._onCssStateChange();
};

interface Root {
    instance: any;
    view: View;
    unmount: () => void;
}

// Launch and root view creation can happen in either order, depending on the native runtime. The promise
// settles once both have happened, so it never resolves with a component that has not been created yet.
function runApplication(create: () => Root): Promise<any> {
    return new Promise((resolve, reject) => {
        let root: Root | null = null;
        let launched = false;
        let ended = false;
        let settled = false;

        const removeListeners = () => {
            Application.off(Application.launchEvent, onLaunch);
            Application.off(Application.exitEvent, onExit);
        };
        const destroy = () => {
            const current = root;
            root = null;
            current?.unmount();
        };
        const ready = () => {
            if (!ended && !settled && launched && root) {
                settled = true;
                Application.off(Application.launchEvent, onLaunch);
                resolve(root.instance);
            }
        };
        const onLaunch = () => {
            launched = true;
            ready();
        };
        const onExit = () => {
            ended = true;
            removeListeners();
            try {
                destroy();
            } finally {
                if (!settled) reject(new Error('Application exited before the root component was ready'));
            }
        };
        const fail = (error: unknown) => {
            ended = true;
            removeListeners();
            try {
                destroy();
            } finally {
                reject(error);
            }
        };

        Application.on(Application.launchEvent, onLaunch);
        Application.on(Application.exitEvent, onExit);
        try {
            Application.run({
                create: reportingErrors(() => {
                    if (ended) {
                        // The activity was finished (Back) and opened again while the process lived: the app had started once, so this is a relaunch, not a failed start.
                        if (!settled) throw new Error('Application has already exited or failed to start');
                        ended = false;
                        Application.on(Application.exitEvent, onExit);
                    }
                    try {
                        root = create();
                    } catch (error) {
                        fail(error);
                        throw error;
                    }
                    ready();
                    return root.view;
                })
            });
        } catch (error) {
            fail(error);
        }
    });
}

export function svelteNativeNoFrame<T>(rootElement: any, data: T): Promise<any> {
    return runApplication(() => {
        const frag = createElement('fragment', window.document as unknown as DocumentNode);
        const { component, unmount } = render(rootElement, {
            target: frag,
            props: data || {}
        });
        return { instance: component, view: (frag.firstChild as NativeElementNode<View>).nativeElement, unmount };
    });
}

export function svelteNative<T>(startPage: any, data: T): Promise<any> {
    return runApplication(() => {
        const rootFrame = createElement('frame', window.document as unknown as DocumentNode) as FrameElement;
        rootFrame.setAttribute("id", "app-root-frame");
        const instance = navigate({
            page: startPage,
            props: data || {},
            frame: rootFrame
        });
        return { instance, view: rootFrame.nativeView, unmount: () => instance.unmount?.() };
    });
}

// Application.run swallows exceptions thrown while creating the root view, which leaves a
// blank screen with no diagnostics.
function reportingErrors<T>(create: () => T): () => T {
    return () => {
        try {
            return create();
        } catch (e) {
            console.error(e, (e as Error)?.stack);
            throw e;
        }
    };
}

// Svelte looks to see if window is undefined in order to determine if it is running on the client or in SSR.
// any imports of svelte/internals global also bind to the current value of window (during module import) so we need to 
// configure our dom now.
initializeDom()


export { navigate, goBack, showModal, closeModal, isModalOpened, initializeDom, DomTraceCategory } from "./dom"
