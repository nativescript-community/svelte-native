import { svelte } from '@sveltejs/vite-plugin-svelte';
import { mergeConfig, type UserConfig } from 'vite';
import {
  applyDependencyConfigs,
  baseConfig,
  getCliFlags,
  registerFrameworkFlavor,
  resolvePlatform,
  type BaseConfigOptions,
} from '@nativescript/vite/framework';
import { getMajorVersion, getProjectSvelteVersion } from './svelte-version.js';

registerFrameworkFlavor({ flavor: 'svelte' });

// Svelte 5 serves its server runtime unless a client condition matches.
// esm-env reads `process.env` at runtime without development/production.
const SVELTE_5_CONDITIONS = [
  'svelte-custom-renderer',
  'svelte',
  'development|production',
];

function assertSupportedSvelte(): void {
  const version = getProjectSvelteVersion();
  if (!version) {
    throw new Error(
      '[vite-svelte] svelteConfig: the `svelte` package is not installed in this project.',
    );
  }
  const major = getMajorVersion(version);
  if (major === null || major < 5) {
    throw new Error(
      `[vite-svelte] svelteConfig requires Svelte 5 (found svelte@${version}). Svelte 4 under Vite needs @sveltejs/vite-plugin-svelte 3, which supports only Vite 5; keep Svelte 4 projects on @nativescript/webpack.`,
    );
  }
}

function assertHmrSupported(mode: string): void {
  if (mode !== 'development' || !getCliFlags().hmr) return;
  throw new Error(
    '[vite-svelte] svelteConfig: HMR is not supported for Svelte yet. Run with --no-hmr (e.g. `ns run ios --no-hmr`).',
  );
}

function svelteExtensions(): string[] {
  const platform = resolvePlatform();
  const suffix = platform === 'visionos' ? 'ios' : platform;
  return suffix ? [`.${suffix}.svelte`, '.svelte'] : ['.svelte'];
}

export interface SvelteConfigOptions {
  /** Options every `@nativescript/vite` flavor config takes, such as `offlineFallback`. */
  baseConfig?: BaseConfigOptions;
}

/**
 * Vite config for Svelte 5 apps (`@nativescript-community/svelte-native` 5+).
 * Compiler options and preprocessors come from the project's `svelte.config.js`.
 */
export const svelteConfig = (
  { mode }: { mode: string },
  options: SvelteConfigOptions = {},
): UserConfig => {
  assertSupportedSvelte();
  assertHmrSupported(mode);

  const config = mergeConfig(
    baseConfig({
      ...options.baseConfig,
      mode,
      flavor: 'svelte',
      dependencyConfigs: 'last',
    }),
    {
      resolve: {
        conditions: SVELTE_5_CONDITIONS,
        extensions: svelteExtensions(),
      },
      plugins: [svelte()],
    },
  );
  return applyDependencyConfigs(config, {
    mode,
    flavor: 'svelte',
    dependencyConfigs: options.baseConfig?.dependencyConfigs,
  });
};
