/**
 * Déclarations de modules CSS pour TypeScript.
 *
 * Metro/Expo gèrent les imports `.css` (global.css) et les CSS Modules au
 * bundling ; ces déclarations ambiantes permettent à `tsc` de les résoudre.
 */

declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.css';
