// Type-checked by test/jsx-typings.test.ts against src/jsx; it is never run. A `@ts-expect-error` line must fail to type check.
const jsx = svelteNative.JSX;

// focus, blur and returnPress of the text inputs, both spellings
jsx.createElement('textField', { onfocus: () => {}, onblur: () => {}, onreturnPress: () => {} });
jsx.createElement('textField', { 'on:focus': () => {}, 'on:blur': () => {}, 'on:returnPress': () => {} });
jsx.createElement('textView', { onfocus: () => {}, onblur: () => {}, onreturnPress: () => {} });
jsx.createElement('textField', { ontextChange: () => {} });
// @ts-expect-error a button has no returnPress
jsx.createElement('button', { onreturnPress: () => {} });

// nested android / ios properties are dotted attributes
jsx.createElement('actionItem', { 'android.position': 'popup', 'ios.systemIcon': 3 });
jsx.createElement('navigationButton', { 'android.systemIcon': 'ic_menu_back' });
// @ts-expect-error not a property of AndroidActionItemSettings
jsx.createElement('actionItem', { 'android.nope': 'popup' });
// @ts-expect-error not a position
jsx.createElement('actionItem', { 'android.position': 'nope' });
// an `any` typed `android` object gives no dotted attribute
// @ts-expect-error
jsx.createElement('label', { 'android.anything': 1 });
jsx.createElement('label', { text: 'x' });

// svelte2tsx lowercases the attribute names of a template element (`ios.systemIcon` is checked as `ios.systemicon`)
jsx.createElement('actionItem', { 'ios.systemicon': 3, 'android.position': 'popup' });
// @ts-expect-error the lowercased name keeps the type of the property
jsx.createElement('actionItem', { 'ios.systemicon': 'x' });
