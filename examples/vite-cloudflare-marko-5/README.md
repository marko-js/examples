Marko w/ Vite + Cloudflare Workers
==================================

## Getting Started
Requires Node 22.19 or later.

```bash
npm install
npm run dev
```

The [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) runs the worker in Cloudflare's runtime, in development and in the preview.

## Production Preview
```bash
npm run preview
```

## Deploy
Sign in with `npx cf auth login`, then set the worker's name in `cloudflare.config.ts`.

```bash
npm run deploy
```

## Routing
This simple example comes with file system based routing implemented using [Vite's glob imports](https://vitejs.dev/guide/features.html#glob-import). It follows similar conventions to [Remix](https://remix.run/docs/en/v1/guides/routing#review).

Any top level `.marko` file under the `./src/pages` directory will automatically be served according to it's path on disk.
We automatically exclude any `components` directories.

For dynamic routes you can prefix the file/folder name with `$`. Or to save creating a folder use an extension that starts with a `$`.
`index` folders and files are also stripped from the path being matched.

Here are some example file system paths, and what their route format ultimately becomes.

```bash
# Static routes
./pages/index.marko => /
./pages/story.marko => /story
./pages/story/index.marko => /story

# Dynamic routes
./pages/story/$id.marko => /story/:id
./pages/story.$id.marko => /story/:id
```

The `input` for the page component will be an object like the following:

```js
{
  url: new URL(...), // a URL instance for the current request.
  request: new Request(...), // The current Request object.
  params: { ... } // An object containing all matched params for the dynamic paths.
}
```

## Common Template for multiple routes
Sometimes you may want to have the same `.marko` component used for multiple routes in your application.
Typically this is done to make the URL a bit prettier and it may be best to simply use a query string or other mechanism instead of multiple pathnames.

However this can be done simply by creating a `.js` file at the alternative paths and re-exporting the `.marko` component from there.

```js
import Template from "./another-template-path.marko";
export { Template as default };
```
