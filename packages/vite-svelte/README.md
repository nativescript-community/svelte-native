# @nativescript-community/vite-svelte

Svelte for [`@nativescript/vite`](https://github.com/NativeScript/NativeScript/tree/main/packages/vite): builds apps that use [`@nativescript-community/svelte-native`](../svelte-native) 5.

## Install

```bash
npm i -D vite @nativescript/vite @nativescript-community/vite-svelte
npx nativescript-vite init
```

`init` writes `vite.config.mts` and sets `bundler: 'vite'` in `nativescript.config.ts`. By hand:

```ts
// vite.config.mts
import { defineConfig } from 'vite';
import { svelteConfig } from '@nativescript-community/vite-svelte';

export default defineConfig(({ mode }) => svelteConfig({ mode }));
```

Compiler options and preprocessors come from `svelte.config.js`; see the [svelte-native README](../svelte-native/Readme.md#installation). It needs `@nativescript/vite` 8.5 or newer and Svelte 5: keep Svelte 4 projects on `@nativescript/webpack`.

## Options

`svelteConfig({ mode }, options?)`:

- `baseConfig`: the options every `@nativescript/vite` flavor takes, such as `offlineFallback` and `dependencyConfigs`. See the `@nativescript/vite` README.

## HMR

Not supported yet. Run with `--no-hmr` (`ns run ios --no-hmr`); a development build under HMR throws.

## Migrating from `@nativescript/vite`

`@nativescript/vite` no longer has a `./svelte` export. Install this package and change the import in `vite.config`:

```diff
-import { svelteConfig } from '@nativescript/vite/svelte';
+import { svelteConfig } from '@nativescript-community/vite-svelte';
```
