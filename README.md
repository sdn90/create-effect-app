# effect-app

A Vite+ template for [Effect](https://effect.website) with the Effect language service (`@effect/tsgo`) and the Effect Oxlint rules.

## Create a project

```bash
vp create github:sdn90/create-effect-app -- my-app
```

## Development

```bash
vp install   # also runs prepare, which patches oxlint and tsrs with the Effect rules
vp check     # format, lint (Effect rules included) and type check
vp test
vp pack
```

## Versions

`@effect/tsgo` patches only the TypeScript, tsrs and Oxlint versions it supports. Versions are pinned exactly for this reason. Upgrade `@effect/tsgo`, `tsrs` and `vite-plus` together. Keep `tsrs` at the version that `vite-plus` bundles, and check the supported versions in the [@effect/tsgo README](https://github.com/Effect-TS/tsgo#supported-package-versions).
