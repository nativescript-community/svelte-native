import { registerSvelteElements } from "./svelte-elements";
import { registerNativeElements } from "./nativescript-elements";

import SvelteNativeDocument from "./svelte/SvelteNativeDocument";
import { NativeCustomEvent } from "./svelte/NativeCustomEvent";
import NativeViewElementNode from "./native/NativeViewElementNode";
import { Observable, Trace, View } from "@nativescript/core";
import { time } from '@nativescript/core/profiling';
import { logger, LogLevel } from "./basicdom";

export { default as HeadElement } from "./svelte/HeadElement";
export { default as TemplateElement, TemplateInstance } from "./svelte/TemplateElement";
export { render, RenderResult, isMounting } from "./renderer";
export { TemplateProps, TemplateItemProps } from "./svelte/TemplateProps";
export { default as SvelteNativeDocument } from "./svelte/SvelteNativeDocument";
export { default as StyleElement } from "./svelte/StyleElement";

export {
    default as NativeElementNode,
    NativeElementPropConfig,
    NativeElementPropType,
    registerNativeConfigElement,
} from "./native/NativeElementNode";
export {
    default as NativeViewElementNode,
    registerNativeViewElement,
} from "./native/NativeViewElementNode";

export * from "./nativescript-elements";
export * from "./basicdom";
export * from "./navigation";

function installGlobalShims(): SvelteNativeDocument {
    //expose our fake dom as global document for svelte components
    let window = global as any;

    window.window = global;
    window.document = new SvelteNativeDocument();

    if ((global as any).__SVELTE_USE_REQUESTANIMATIONFRAME_OVERRIDE__ !== false) {
        // we still need this as of N 9 as the android runtime does not return the same kind of values
        // for window.performance.now() and requestAnimationFrame value. So they are not comparable
        Object.defineProperty(global, 'requestAnimationFrame', {
            value: (action: (now: DOMHighResTimeStamp) => {}) => {
                setTimeout(() => action(window.performance.now()), 33); //about 30 fps
            },
            configurable: true,
            writable: true,
        })
    }

    window.getComputedStyle = (node: NativeViewElementNode<View>) => {
        return node.nativeView.style;
    };
    if (!window.performance) {
        window.performance = {
            now: time,
        };
    }
    

    window.CustomEvent = NativeCustomEvent as any;

    // svelte does `value instanceof EventTarget` to skip DOM nodes; the android runtime has no global EventTarget
    if (!window.EventTarget) {
        window.EventTarget = Observable;
    }

    window.dispatchEvent = function (event: CustomEvent) {
        logger.info(() => `Event dispatched ${event}`);
    };

    return window.document;
}

export const DomTraceCategory = "SvelteNativeDom";

function initializeLogger() {
    logger.setHandler((message, level) => {
        let traceLevel = Trace.messageType.log;
        switch (level) {
            case LogLevel.Debug:
                traceLevel = Trace.messageType.log;
                break;
            case LogLevel.Info:
                traceLevel = Trace.messageType.info;
                break;
            case LogLevel.Warn:
                traceLevel = Trace.messageType.warn;
                break;
            case LogLevel.Error:
                traceLevel = Trace.messageType.error;
                break;
        }
        if (Trace.isEnabled() || traceLevel == Trace.messageType.error) {
            Trace.write(message(), DomTraceCategory, traceLevel);
        }
    });
}

let initializedDom = false;
export function initializeDom() {
    if ( initializedDom) {
        return;
    }
    initializedDom = true;
    initializeLogger();
    if (typeof __UI_USE_EXTERNAL_RENDERER__ != "undefined" &&  __UI_USE_EXTERNAL_RENDERER__) {
    } else {
        registerNativeElements();
    }
    registerSvelteElements();
    return installGlobalShims();
}
initializeDom();