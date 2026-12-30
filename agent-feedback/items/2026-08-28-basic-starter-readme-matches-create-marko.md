---
type: dx
impact: low
effort: low
site: examples/basic/README.md
---

# Describe the scaffold in the basic starter's README

This is the README shipped with the default template. Its Overview lists `dev`, `build` and `preview` but not `start` (`node --enable-source-maps ./dist/index.mjs`), which is the only way to run what `npm run build` produced. Nothing names the files the scaffold creates either: `src/routes/+layout.marko`, `src/routes/+meta.json`, `src/tags/mouse-mask.marko`, `tsconfig.json` and the generated `.marko-run/` all go unmentioned, so the first orientation pass has to come from `find`. Rewrite it on the shape of `examples/app/README.md`, which names `src/routes` and `src/tags` and lists the scripts including `npm start`.

Check: `grep -c 'npm start\|npm run start\|src/tags' examples/basic/README.md` prints 0, while `node -p "Object.keys(require('./examples/basic/package.json').scripts)"` lists `start` and `examples/basic/src/tags` exists.
