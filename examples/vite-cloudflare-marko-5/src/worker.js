import { router } from "./router";

export default {
  fetch(request) {
    const url = new URL(request.url);
    const match = router.find(url.pathname);
    return match
      ? match.handler({ url, params: match.params, request })
      : new Response(null, { status: 404 });
  },
};
