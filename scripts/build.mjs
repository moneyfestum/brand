// Generates dist/ from tokens/tokens.json. No dependencies: plain Node.
// dist/ is committed so apps can install this repo straight from GitHub.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));
delete tokens.$comment;
const out = join(root, 'dist');
mkdirSync(out, { recursive: true });

const HEADER = '/* Generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */\n';
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const vars = (obj, indent) =>
  Object.entries(obj).map(([k, v]) => `${indent}--${k}: ${v};`).join('\n');
const bezier = (b) => `cubic-bezier(${b.join(', ')})`;

// ---- CSS: light on :root, dark via OS preference or [data-theme="dark"] ----
const { light, dark } = tokens.color;
const css = `${HEADER}
:root {
  color-scheme: light;
${vars(light, '  ')}
${vars(Object.fromEntries(Object.entries(tokens.logo).map(([k, v]) => [`logo-${k}`, v])), '  ')}
${Object.entries(tokens.ease).map(([k, v]) => `  --ease-${k}: ${bezier(v)};`).join('\n')}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
${vars(dark, '    ')}
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;
${vars(dark, '  ')}
}
`;
writeFileSync(join(out, 'tokens.css'), css);

// ---- JS: camelCase keys, for React Native and charts ----
const camelObj = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [camel(k), v]));
const js = {
  logo: tokens.logo,
  colors: { light: camelObj(light), dark: camelObj(dark) },
  radius: tokens.radius,
  space: tokens.space,
  font: tokens.font,
  ease: tokens.ease,
};
writeFileSync(
  join(out, 'index.js'),
  `${HEADER}${Object.entries(js)
    .map(([k, v]) => `export const ${k} = ${JSON.stringify(v, null, 2)};`)
    .join('\n\n')}\n`,
);

// ---- Types ----
const shape = (o) =>
  `{ ${Object.entries(o).map(([k, v]) => `readonly ${/^[a-z_$][\w$]*$/i.test(k) ? k : JSON.stringify(k)}: ${typeof v === 'object' && !Array.isArray(v) ? shape(v) : Array.isArray(v) ? `readonly [${v.map(() => 'number').join(', ')}]` : typeof v}`).join('; ')} }`;
const dts = `${HEADER}export type ColorTokens = ${shape(js.colors.light)};
export declare const logo: ${shape(js.logo)};
export declare const colors: { readonly light: ColorTokens; readonly dark: ColorTokens };
export declare const radius: ${shape(js.radius)};
export declare const space: ${shape(js.space)};
export declare const font: ${shape(js.font)};
export declare const ease: ${shape(js.ease)};
`;
writeFileSync(join(out, 'index.d.ts'), dts);

console.log('Built dist/tokens.css, dist/index.js, dist/index.d.ts');
