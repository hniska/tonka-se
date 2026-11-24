// Send www.tonka.se to tonka.se. Serve all other requests from public/.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.tonka.se") {
      return Response.redirect(`https://tonka.se${url.pathname}${url.search}`, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
