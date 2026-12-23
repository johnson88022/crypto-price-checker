// Pages Function: forward /api/* to the Worker API.
const WORKER_ORIGIN = "https://crypto-price-checker-api-v2.johnson88022.workers.dev";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = WORKER_ORIGIN + url.pathname + url.search;
  return fetch(target, context.request);
}
