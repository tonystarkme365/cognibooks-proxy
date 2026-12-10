export async function onRequest(context) {
  const url = new URL(context.request.url);
  url.hostname = "cognibooks.tonystarkme365.workers.dev";
  url.protocol = "https:";
  
  const newRequest = new Request(url, {
    method: context.request.method,
    headers: context.request.headers,
    body: context.request.body,
    redirect: context.request.redirect,
    cf: context.request.cf
  });
  
  return fetch(newRequest);
}