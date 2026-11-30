---
type: dx
impact: low
effort: low
site: examples/vite-express/package.json › scripts
---

# Ship `@marko/type-check` and a `check` script in the `vite-express` starter

`vite-express` ships a `tsconfig.json` with `strict: true` and `include: ["src/**/*"]`, but it does not list `@marko/type-check` and no script runs `mtc`, so `vite build --app` happily builds a project with type errors and type-checking the scaffold means discovering and installing the tool by hand. `tsc` is not a substitute, since it skips `.marko` files, and `mtc` alone passes templates the compiler rejects, such as one with a misspelled tag, so the script also has to compile the app. The `check` script in `basic` and `app` builds with `marko-run`, which this example does not use. Fix `2026-08-28-vite-express-tsconfig-missing-noemit.md` first, then add `@marko/type-check` and a `check` script that builds the app and runs `mtc`.

Check: `node -p "!!require('./examples/vite-express/package.json').devDependencies['@marko/type-check']"` prints `false`, and `grep -rn -iE 'mtc|type-check|typecheck' examples/vite-express --exclude-dir=node_modules` exits 1 with no hit. In a copy of `examples/vite-express`, run `npm install && npm install -D @marko/type-check`, then add `<buton>x</buton>` to `src/routes/index/template.marko`. `npx mtc` exits 0, while `npm run build` exits 1 and reports the tag.
