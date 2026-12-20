// Bird flashcards — xeno-canto relay (a Cloudflare Worker).
//
// xeno-canto's recording downloads (https://xeno-canto.org/<id>/download) send no CORS headers, so the app can play
// them but can't save them for offline use. This worker fetches one recording and hands it back with the header that
// lets the app save it:
//   GET /xc/<number>  →  https://xeno-canto.org/<number>/download
// It answers only the app's own site (and a local test server), only for that one kind of URL, and logs nothing.

const ALLOWED_ORIGINS = new Set(["https://isaacahuvia.github.io"]);
const DEV_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;
const USER_AGENT = "bird-flashcards-relay/1 (+https://github.com/isaacahuvia/bird-flashcards)";

function cors(origin){
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Expose-Headers": "Content-Length, Content-Type",
    "Vary": "Origin",
  };
}

export default {
  async fetch(request){
    const origin = request.headers.get("Origin") || "";
    if(!ALLOWED_ORIGINS.has(origin) && !DEV_ORIGIN.test(origin)) return new Response("Forbidden", { status:403 });
    if(request.method === "OPTIONS") return new Response(null, { status:204, headers:{ ...cors(origin), "Access-Control-Max-Age":"86400" } });
    if(request.method !== "GET") return new Response("Method not allowed", { status:405, headers:cors(origin) });

    const m = new URL(request.url).pathname.match(/^\/xc\/(\d{1,9})$/);
    if(!m) return new Response("Not found", { status:404, headers:cors(origin) });

    let upstream;
    try{
      upstream = await fetch(`https://xeno-canto.org/${m[1]}/download`, {
        headers:{ "User-Agent":USER_AGENT },
        redirect:"follow",
        // keep a recording for a day at Cloudflare so a retry doesn't fetch it again; never keep errors long
        cf:{ cacheEverything:true, cacheTtlByStatus:{ "200-299":86400, "300-499":60, "500-599":0 } },
      });
    }catch(e){
      return new Response("xeno-canto unreachable", { status:502, headers:cors(origin) });
    }
    const headers = new Headers(cors(origin));
    for(const h of ["Content-Type", "Content-Length"]){ const v = upstream.headers.get(h); if(v) headers.set(h, v); }
    return new Response(upstream.body, { status:upstream.status, headers });
  },
};
