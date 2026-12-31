# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [5.0.0](https://github.com/nativescript-community/svelte-native/compare/v5.0.0-rc.5...v5.0.0) (2026-12-31)


### Features

* **jsx:** type focus, blur and returnPress of the text inputs and the dotted android/ios properties ([a7c0dfb](https://github.com/nativescript-community/svelte-native/commit/a7c0dfb5c7b788e0c56ca19bdfd6864781c3c315))


### Bug Fixes

* create a new root when the app starts again in a live process after it exited ([c38c127](https://github.com/nativescript-community/svelte-native/commit/c38c127b325614f31b9eefc6665e772290e882fb))

## [5.0.0-rc.5](https://github.com/nativescript-community/svelte-native/compare/v5.0.0-rc.4...v5.0.0-rc.5) (2026-12-17)


### Features

* **jsx:** suggest only the real attribute names and derive both event forms ([2cebef5](https://github.com/nativescript-community/svelte-native/commit/2cebef5e625faa5c2b79903cdf0dd3d14b32a7c6))

## [5.0.0-rc.4](https://github.com/nativescript-community/svelte-native/compare/v5.0.0-rc.3...v5.0.0-rc.4) (2026-12-16)


### Features

* **eslint:** add rules flagging the svelte 4 syntax to migrate ([ec8c629](https://github.com/nativescript-community/svelte-native/commit/ec8c6297583ce1308aadef97ab31f97826dadfd6))
* **jsx:** accept `on:event` typings as `onevent` attributes ([5ce58f1](https://github.com/nativescript-community/svelte-native/commit/5ce58f1773e69cc0ae950ecaffe61ac2319681ee))
* **jsx:** accept lowercased and platform-prefixed attributes in createElement ([b400348](https://github.com/nativescript-community/svelte-native/commit/b400348b54ba6ffe806d15284cf6b1e3e6b9d384))


### Bug Fixes

* **dom:** rebind recycled templates while svelte runs a derived or block effect ([9adabf9](https://github.com/nativescript-community/svelte-native/commit/9adabf9d95ade1e796d6e35aebe7b2367586f3d2))

## [5.0.0-rc.3](https://github.com/nativescript-community/svelte-native/compare/v5.0.0-rc.2...v5.0.0-rc.3) (2026-12-16)

## [5.0.0-rc.2](https://github.com/nativescript-community/svelte-native/compare/v5.0.0-rc.1...v5.0.0-rc.2) (2026-12-14)


### Bug Fixes

* **dom:** define a global EventTarget when the runtime has none ([2749527](https://github.com/nativescript-community/svelte-native/commit/2749527977856b958e20447aba2927dad3a51c34))

## [5.0.0-rc.1](https://github.com/nativescript-community/svelte-native/compare/v5.0.0-rc.0...v5.0.0-rc.1) (2026-11-26)


### Features

* **preprocess:** rewrite transition directives to attachments ([966cc41](https://github.com/nativescript-community/svelte-native/commit/966cc411656bc2b2cbc0ccabc69d1bc101e05a85))
* **preprocess:** support on:event forwarding and fix CustomEvent shim ([edadc2d](https://github.com/nativescript-community/svelte-native/commit/edadc2de768c6fbf4d0afa0e8ae16170aeecb068))
* **templates:** mount API, finer recycling updates and batched native updates ([e5fb443](https://github.com/nativescript-community/svelte-native/commit/e5fb44350d553f32203816fdc3a88795db484591))
* **transitions:** collapse option animating height and margins with the transition ([450ac93](https://github.com/nativescript-community/svelte-native/commit/450ac93248ec585bafbb8ad629d89ab02c8a0376))
* **transitions:** native-animated transitions as attachments ([7050be3](https://github.com/nativescript-community/svelte-native/commit/7050be34583db8c5f7cdb6423ccf7bed0d6941a0))


### Bug Fixes

* **build:** resolve the shared renderer from the transitions bundle ([ff791f4](https://github.com/nativescript-community/svelte-native/commit/ff791f4d5d460bc1f0fb869c207915a790a3bf89))
* **demo:** commit webpack config resolving Svelte 5's client runtime ([741ec9f](https://github.com/nativescript-community/svelte-native/commit/741ec9f79f01ef6f815c1f8526ac9381897e4473))
* **preprocess:** keep function attributes on elements with a spread ([d307909](https://github.com/nativescript-community/svelte-native/commit/d3079092b1392a5e2d5acea8ed1d7588b62ad4e3))
* **transitions:** collapse intro no longer jumps to full height before growing ([5ee8792](https://github.com/nativescript-community/svelte-native/commit/5ee8792dc91bc1853387618dc0fa7bfb58f3f308))
* **transitions:** do not cancel the outro when the effect is torn down ([bf51777](https://github.com/nativescript-community/svelte-native/commit/bf517773d1d8500a8ccc5ad5979875daa88fbec4))

## [5.0.0-rc.0](https://github.com/nativescript-community/svelte-native/compare/v1.0.32...v5.0.0-rc.0) (2026-11-24)

Svelte 5 support, built on Svelte's official custom renderer API (`svelte@^5.59.0`).

### ⚠ BREAKING CHANGES

* Requires `svelte@^5.59.0`; Svelte 3/4 projects should stay on the Svelte 4 line (1.x, then 4.x from the `4.x` branch).
* Components are compiled with `compilerOptions.experimental.customRenderer: "@nativescript-community/svelte-native/dom/renderer"`, and `svelteNativePreprocess()` from `@nativescript-community/svelte-native/preprocess` replaces `svelte-native-preprocessor`.
* `animate:`, `{@html}` and `<svelte:head|window|body|document>` are not supported by Svelte in custom renderer mode. `transition:`/`in:`/`out:` are rejected too, and replaced by native transitions (see Features).
* `navigate()`/`showModal()` return the component's exports with `unmount()` (`$destroy()` remains as an alias); `$set`/`$on` are gone.
* `|once` on component events is not supported.

### Features

* NativeScript custom renderer for Svelte 5 (runes and legacy components).
* `svelteNativePreprocess()`: `bind:this`, two-way `bind:<prop>` (including function bindings), `on:` directives (with `|once`) and `<parent.prop>` property elements on NativeScript elements, and `on:` on components via `createEventDispatcher`.
* `<Template>` supports `let:item`/`let:index` and `{#snippet children({ item, index })}`; ListView rows are mounted once, updated in place when recycled (including mutated items), see the declaring component's context, and are unmounted with their template.
* `TemplateProps` helper for plugins with natively recycled views.
* `once` event listener option.
* Event forwarding (`on:tap` without a handler) on elements and components, through a `createEventDispatcher` the preprocessor adds to the component.
* Native transitions, `@nativescript-community/svelte-native/transitions`: `fade`, `fly`, `slide`, `scale` and `transition()` used as `{@attach}`, running one `view.animate()` for the intro and, once the element's own block removes it, the outro. Options `delay`, `duration`, `easing`, `intro`, `outro`, `collapse`. `transition:`/`in:`/`out:` with these functions are rewritten to attachments by `svelteNativePreprocess()`.
* `TemplateElement.mount()` and in-place updates of recycled rows batched into one native layout request.

### Bug Fixes

* DOM sibling links after `insertBefore`, which could leave native views behind when content mounted before an anchor was removed.
* `showModal()` without a root `Frame`.
* Errors thrown while creating the root view are logged instead of leaving a blank screen.
* `checked` bindings on `<switch>`.
* Function-valued attributes (e.g. `itemTemplateSelector` of a `collectionview`) on an element with `{...spread}`: Svelte drops them under a custom renderer, the preprocessor re-applies them with an `{@attach}`.

### [1.0.32](https://github.com/nativescript-community/svelte-native/compare/v1.0.31...v1.0.32) (2025-12-28)


### Bug Fixes

* more transition fixes ([e7f5064](https://github.com/nativescript-community/svelte-native/commit/e7f5064e95899d4d08e5967d7d2e751790bc4a91))

### [1.0.31](https://github.com/nativescript-community/svelte-native/compare/v1.0.30...v1.0.31) (2025-12-28)


### Bug Fixes

* transitions not working again ([9768eb8](https://github.com/nativescript-community/svelte-native/commit/9768eb881cb50edb91e559bb459abb4bfc05fdc6))

### [1.0.30](https://github.com/nativescript-community/svelte-native/compare/v1.0.29...v1.0.30) (2025-10-17)


### Bug Fixes

* showModal should default parent to top current frame page before rootView ([76c630a](https://github.com/nativescript-community/svelte-native/commit/76c630a333295b03cee05c761a7fc1a75aa3440c))

### [1.0.29](https://github.com/nativescript-community/svelte-native/compare/v1.0.28...v1.0.29) (2024-11-07)


### Bug Fixes

* potential error while using `goBack` ([33eebc8](https://github.com/nativescript-community/svelte-native/commit/33eebc8b0d2c699c5b7ad5acf69eec3cbf7fb697))

### [1.0.28](https://github.com/nativescript-community/svelte-native/compare/v1.0.27...v1.0.28) (2024-10-16)


### Bug Fixes

* allow to extend `IntrinsicElements` ([45978dd](https://github.com/nativescript-community/svelte-native/commit/45978ddfc0d0072081cbbc8f40c9e9e00073dac9))
* expose `AsComponent` for custom Template classes ([c72688c](https://github.com/nativescript-community/svelte-native/commit/c72688cf0130f8ba5c05e0a175ec53f78f927517))
* expose ios / android components (wrapping #if __ANDROID__/__IOS__) ([acc7289](https://github.com/nativescript-community/svelte-native/commit/acc72899471ad3760c05e4bb98138e678ebc971a))

### [1.0.27](https://github.com/nativescript-community/svelte-native/compare/v1.0.26...v1.0.27) (2024-07-04)


### Bug Fixes

* agnostic `resolveComponentElement` and typings to fit all cases ([e642093](https://github.com/nativescript-community/svelte-native/commit/e6420938d2f56c4c70b5b8e13261edfd172796bd))
* call `initializeDom` in dom file because some users might not use top level index ([baa0361](https://github.com/nativescript-community/svelte-native/commit/baa036136a53dcbf088bd04dc93569559f5a4522))
* use window.document in all cases ([184475d](https://github.com/nativescript-community/svelte-native/commit/184475d827bcb20bd7be06be1f7ec38bd5c595b3))

### [1.0.26](https://github.com/nativescript-community/svelte-native/compare/v1.0.25...v1.0.26) (2024-07-02)


### Bug Fixes

* missing exports (sorry for the 3 releases back to back ...) ([8269bbd](https://github.com/nativescript-community/svelte-native/commit/8269bbd0be853f011a72bf90664ea29d682a4031))

### [1.0.25](https://github.com/nativescript-community/svelte-native/compare/v1.0.24...v1.0.25) (2024-07-02)


### Bug Fixes

* export navigation util methods like `resolveFrame` and `resolveComponentElement` ([019a835](https://github.com/nativescript-community/svelte-native/commit/019a835617f15e21415b19737e9107963c93c6dc))

### [1.0.24](https://github.com/nativescript-community/svelte-native/compare/v1.0.23...v1.0.24) (2024-07-02)


### Bug Fixes

* allow `backStackEntry` to be passed directly to `goBack` ([8e59028](https://github.com/nativescript-community/svelte-native/commit/8e590280832934aaf4ff703e865fb9fbc3d94455))

### [1.0.23](https://github.com/nativescript-community/svelte-native/compare/v1.0.21...v1.0.23) (2024-06-26)


### Bug Fixes

* dont crash on exit if no root page instance ([7065006](https://github.com/nativescript-community/svelte-native/commit/7065006c05ec9141f0e78fcb9608bce4bb503174))
* update peer deps ([0f23241](https://github.com/nativescript-community/svelte-native/commit/0f23241888c6ca3fc9a1a802baff367b5c0e4ea0))

## [1.0.22]
  - fix: dont crash on exit if no root page instance

## [1.0.21]
  - fix: prevent crash on `closeModal` if called without modal

## [1.0.20]
  - fix: transition error handling
  - fix: transition fix
  - chore: fix regression after last changes

## [1.0.19]
  - fix: completely ignore other platforms (ios: or android:)

## [1.0.18]
  - fix(android): allow custom transition on navigation back

## [1.0.17]
  - fix: dont catch and re throw on error or we loose original stack

## [1.0.16]
  - fix: support svelte class directive

## [1.0.15]
  - fix: correctly destroy root element on application exit

## [1.0.14]
  - feat: allow `let:index` in `Template`

## [1.0.13]
  - fix: dont rely on a custom `modalStack` anymore

## [1.0.12]
  - fix: error fix with bezier curves

## [1.0.11]
  - fix: broken typings

## [1.0.10]
  - fix: use `time` method and only set performance if necessary

## [1.0.9]
  - fixed `svelteNative` and `svelteNativeNoFrame` typings. Props parameter type is now inferred from component

## [1.0.8]
  - fixed jsx typings and add missing `layoutChanged` event

## [1.0.7]
  - fix global typings and made typings more generic to infer props from svelte component

## [1.0.6]
  - Fix elements properties change to null/undefined not being seen by N Views

## [1.0.5]
  - Updated type definitions used by language server to resolve issue with "on:tap" style events
  - Updated definitions to include new properties from Nativescript core 8.1.3

## [1.0.4]
  - Fix showModal, not all controls have nativeView

## [1.0.3]
  - Fix typescript types for SvelteComponent and Template

## [1.0.2]
  - Fix detection of external renderer when being bundled by REPL

## [1.0.1]
  - change appendChild logic to match other Nativescript flavours

## [1.0.0]
  - Drop the "beta" suffix, see below betas for changes from 0.9

## [1.0.0-beta.6]
  - revert prior fix and apply a proper fix.

## [1.0.0-beta.5]
  - Fall back to global document when owner not provided to createElement()
  - Fix bug introduced in beta.4 which prevented registration of events for items not derived from View

## [1.0.0-beta.4]
  - Update supported svelte version
  - Internal change which should allow self registration of components to reduce bundle size

## [1.0.0-beta.3]
  - Update to Nativescript 8.1
  - Resolve several problems preventing svelte 3.42.x from working with svelte native
  - Resolve a problem preventing svelte-loader 3.x from working correctly with svelte native

## [1.0.0-beta.2]
  - Change JSX types to use interfaces so they can be extended/augmented
  - Added `shims.d.ts` to fix type errors reporting on `bind:this`

## [1.0.0-beta.1]
  
  - Update JSX types based on latest 8.0.2 fixing some errors in the type definitions

## [1.0.0-beta.0]
  
  - **BREAKING**: BottomNavigation and Tabs are gone, use `@nativescript-community/ui-material-tabs` and `@nativescript-community/ui-material-bottom-navigation` as drop in replacements
  - **BREAKING**: Svelte Native is now case sensitive on attributes, this brings it in line with other frameworks on NativeScript. The types included should give nice autocomplete and hints in VSCode to help.
  - Added RootLayout component
  - Rebuild against NativeScript 8 (changes in NS8 [here](https://blog.nativescript.org/nativescript-8-announcement/#updating-to-nativescript-8)) 
  - Add JSX types for core widgets for better VSCode experience


## [0.9.5]
  - Fix typing for Template element (added $$prop_defs)
  - Initialize Dom on package import so that svelte latches onto our populated global and window shims correctly

## [0.9.4]
  - Only include children that set the same property on parent when calculating index.

## [0.9.3]
  - Fix regression in attribute setter logic

## [0.9.2]
  - Test harness is working again
  - Fixed regression for tabstrip item removal
  - Resolved more property names

## [0.9.1]
  - Nativescript 7 support
  - Resolve [Object object] in listview when using itemTemplateSelector

## [0.8.5]
  - Resolve Formatted string reactivity [#166](https://github.com/nativescript-community/svelte-native/issues/166)
  - Prevent resolving of log messages when trace is not enabled

## [0.8.4]
  - Remove calls to deprecated "topmost()"


## [0.8.3]
  - Fix animations by overwriting NativeScripts slightly non-compliant requestAnimationFrame
  - Fix slide animation

## [0.8.2]
  - Fix event bubbling with less monkey patching.
  
## [0.8.1]
  - Fix event bubbling [#124](https://github.com/nativescript-community/svelte-native/issues/124)


## [0.8.0]
  - Fix bug in segmented bar (re)creation closes [#118](https://github.com/nativescript-community/svelte-native/issues/118) and [#119](https://github.com/nativescript-community/svelte-native/issues/119)
  - Correctly handle multiple child text nodes
  - Added ability to override nativescript tags with your own. Closes [#105](https://github.com/nativescript-community/svelte-native/issues/105) 
  - Swap to @nativescript/core from tns-core-modules. Closes [#103](https://github.com/nativescript-community/svelte-native/issues/103) 
  - Internal logger now skips evaluation of template strings when logging is disabled
  - Upgrade to nativescript 6.4
  - Upgrade to svelte 3.19.*
  

## [0.7.3]
  - provide timestamp to requestAnimationFrame shim,fixes transition problems with svelte 3.16+


## [0.7.2]
  - use most recent patch of svelte and tns-core-modules instead of most recent minor, this should help prevent breakages by upstream dependencies
  - Require svelte 3.16.*
  - Detect nativescripts own requestAnimationFrame polyfill and don't try to overwrite
  

## [0.7.1]
  - Fix Tabs component rendering on iOS
  - Fix Tabs component on start page crashes app on iOS

## [0.7.0]
  - Support for Nativescript 6.2
  - Clear history when frame direct child change causes a navigation, closes [#96](https://github.com/nativescript-community/svelte-native/issues/96)

## [0.6.1]
  - Restored custom TabStrip element implementation to work around [problem with tabstripitem view creation](https://github.com/NativeScript/NativeScript/issues/7608)

## [0.6.0]

### Breaking Changes
  - Renamed NativeElementNode to NativeViewElementNode and added a parent class NativeElementNode which handles nativescript entities not derived from View
  - Removed "meta" legacy onInsert and Remove hook container

### Added
  - support for `prop:` directive to set the value of the containing node to the nativeView of the current node e.g `<gridLayout prop:mainContent>` for sideDrawer
  - Added a parameter to NativeElementNode that configures the prop: behaviour and defines the correct casing of any property
  - Added a parameter `setsParentProp` to NativeElementNode that specifies a property on the perent node to set to constructed element when inserted.
  - Added registerNativeViewElement and registerNativeConfigElement exports. These help change:
```
  registerElement('myTag', () => new NativeViewElementNode('myTag', require('some-tns-plugin/mytag').MyTag))
```
into
```
  registerNativeViewElement('myTag', () => require('some-tns-plugin/mytag').MyTag )
```
  - Added `svelteNativeNoFrame` which allows you to launch your app without an implicit root frame. Great for when you are using RadSidebar


### Changes
  - Refactored property name normalization to cache based on object prototype so we aren't walking all defined properties every time we get or set.
  - Use the new 'scoped styles' boolean parameter when calling addCss if we don't detect any :global() styles. This should improve perf.
  
  
## [0.5.3]
  - Add support for itemTemplateSelector closes [#86](https://github.com/nativescript-community/svelte-native/issues/86)

## [0.5.2]
  - Fix frame not found by Id [#82](https://github.com/nativescript-community/svelte-native/issues/82)

## [0.5.1]
  - Fix animations when using latest svelte

## [0.5.0]
  - Updated to [NativeScript 6.1](https://www.nativescript.org/blog/nativescript-6.1-kotlin-support-is-here)
  - Support Tabs, TabStrip, and Bottom Navigation components

## [0.4.3]
  - Support sveltes new dev document.dispatch calls
  - Update to svelte 3.12.1

## [0.4.2]
  - Update to svelte 3.7.1 and add workaround for https://github.com/sveltejs/svelte/issues/3364

## [0.4.1]
  - Pin against svelte 3.6.1 to resolve #44 while waiting for https://github.com/sveltejs/svelte/issues/3354

## [0.4.0] - 
  - Built against latest svelte 3.6.7 and Nativescript 6.0

## [0.3.4] - 2019-06-15
  - ListItem template components are now created with `intro: true`

## [0.3.3] - 2019-05-22

### Fixed
  - mounting with anchor uses correct index during insert (fixes #30)

## [0.3.2] - 2019-05-16

### Fixed
  - class: directives now work with falsy values

### Changed
  - Bumped Nativescript to 5.4
  - Bumped Svelte to 3.4
  - Updated unit tests to use bundled svelte components instead of compiling as part of test.

## [0.3.1] - 2019-04-30

### Added
  - Removed console log spam and added to a NativeScript trace category exported as `DomTraceCategory`

## [0.3.0] - 2019-04-23

### Added
 - Introduced a Changelog

### Changed
 - Bumped versions to use freshly released Svelte 3.0.0
