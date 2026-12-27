# Svelte Native

Svelte for [NativeScript](https://nativescript.org). Docs and tutorials: https://svelte-native.technology

| Package                                                           | Description                                 |
| ----------------------------------------------------------------- | ------------------------------------------- |
| [`@nativescript-community/svelte-native`](packages/svelte-native) | Svelte components rendering native views.   |
| [`@nativescript-community/vite-svelte`](packages/vite-svelte)     | The Svelte flavor for `@nativescript/vite`. |

## Development

```bash
npm install
npx nx run-many -t build typecheck test
```

[`demo/`](demo) is a complete app and [`docs_src/`](docs_src) the website.

`release.yml` releases `svelte-native` (tag `vX.Y.Z`), `release-vite-svelte.yml` releases `vite-svelte` (tag `vite-svelte@X.Y.Z`).

## License

MIT
