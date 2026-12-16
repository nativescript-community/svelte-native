import { describe, it, expect } from 'vitest';
import { flushSync, mount } from 'svelte';
import renderer, { FakeNode } from './fake-renderer';
import { TemplateProps } from '../src/dom/svelte/TemplateProps';
import ZzUse from './fixtures/ZzUse.svelte';

function setup(props: Record<string, any> = {}) {
    const root = new FakeNode('fragment');
    const component = mount(ZzUse as any, { target: root, renderer, props }) as any;
    flushSync();
    const list = root.elements.find((n) => n.name === 'collectionview')!;
    return { component, list };
}

describe('CollectionView wrapper', () => {
    it('renders a collectionview with its attributes', () => {
        const { list } = setup({ rows: ['a', 'b'] });
        expect(list.attrs.items).toEqual(['a', 'b']);
        expect(list.attrs.id).toBe('main');
        expect(list.attrs.row).toBe(2);
        expect(list.attrs['ios:animateItemUpdate']).toBe(false);
    });

    it('registers one template per snippet, the default one without a key', () => {
        const { list } = setup();
        const templates = list.elements.filter((n) => n.name === 'template');
        expect(templates.map((n) => n.attrs.key)).toEqual([undefined, 'animated']);
        expect(list.attrs.template_animated).toBeUndefined();
        expect(list.attrs.children).toBeUndefined();
    });

    it('keeps function attributes (selector, id generator)', () => {
        const selector = () => 'animated';
        const itemIdGenerator = () => 1;
        const { list } = setup({ selector, itemIdGenerator });
        expect(list.attrs.itemTemplateSelector).toBe(selector);
        expect(list.attrs.itemIdGenerator).toBe(itemIdGenerator);
    });

    it('does not take a function attribute for a template', () => {
        const itemIdGenerator = () => 1;
        const { list } = setup({ itemIdGenerator });
        expect(list.elements.filter((n) => n.name === 'template').length).toBe(2);
    });

    it('listens to an on* callback as a native event', () => {
        const calls: any[] = [];
        const { list } = setup({ onscroll: (event: any) => calls.push(event) });
        list.fire('scroll', { eventName: 'scroll' });
        expect(calls.length).toBe(1);
    });

    it('keeps the case of a camelCase event name', () => {
        const calls: any[] = [];
        const { list } = setup({ extra: { onlayoutCompleted: (event: any) => calls.push(event), ondataPopulated: (event: any) => calls.push(event) } });
        expect(Object.keys(list.listeners).sort()).toEqual(['dataPopulated', 'layoutCompleted']);
        list.fire('layoutCompleted', { eventName: 'layoutCompleted' });
        expect(calls.length).toBe(1);
    });

    it('binds the element', () => {
        const { component, list } = setup();
        expect(component.getElement()).toBe(list);
    });

    it('renders a template with its item and index', () => {
        const { list } = setup();
        const template = list.elements.find((n) => n.name === 'template' && n.attrs.key === 'animated')!;
        const props = new TemplateProps('x', 3);
        const cell = new FakeNode('element', 'cell');
        mount(template.attrs.component, { target: cell, props: props.props, context: template.context, renderer });
        flushSync();
        expect(cell.elements[0].attrs.text).toBe('animated x');
    });
});
