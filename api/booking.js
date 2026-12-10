const studyOrigin = "https://ctier-driving-study.vercel.app";
const bookingOrigin = "https://memphis-driving-study-december-2026.fabled-camel-7881.chatgpt.site";

export default async function booking(request, response) {
  response.setHeader("Cache-Control", "private, no-store");
  response.setHeader("Referrer-Policy", "same-origin");
  response.setHeader("X-Robots-Tag", "noindex");
  const slot = request.query.slot;
  if (slot !== undefined && (typeof slot !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{4}$/.test(slot))) {
    return response.status(404).send("Appointment not found.");
  }
  const options = { method: request.method, redirect: "error" };
  if (request.method === "POST") {
    const origin = request.headers.origin;
    const sameOriginNavigation = (!origin || origin === "null") &&
      request.headers["sec-fetch-site"] === "same-origin";
    if (origin !== studyOrigin && !sameOriginNavigation) {
      return response.status(403).setHeader("Content-Type", "text/html; charset=utf-8").send(
        '<p>We could not verify this booking submission. <a href="/book">Reopen the booking page</a> and try again.</p>'
      );
    }
    if (request.headers["content-type"]?.split(";")[0] !== "application/x-www-form-urlencoded") {
      return response.status(415).send("Please use the booking form.");
    }
    const body = typeof request.body === "string"
      ? Object.fromEntries(new URLSearchParams(request.body))
      : request.body || {};
    options.headers = { Origin: bookingOrigin };
    options.body = new URLSearchParams();
    for (const key of ["slot","name","email","phone","age","gender","experience","occupation","notes","driverType","manage","expectedSlot"]) {
      if (typeof body[key] === "string") options.body.set(key,body[key]);
    }
  } else if (request.method !== "GET") {
    return response.status(405).end();
  }
  try {
    const target = new URL(slot ? "/slot/" + slot : "/", bookingOrigin);
    if (!slot && typeof request.query.manage === "string" && /^[a-f0-9]{64}$/.test(request.query.manage)) {
      target.searchParams.set("manage", request.query.manage);
    }
    if (slot && request.method === "GET" && request.query.calendar === "1") {
      target.searchParams.set("calendar", "1");
    }
    const upstream = await fetch(target, options);
    const contentType = upstream.headers.get("content-type") || "";
    if (contentType.startsWith("text/calendar")) {
      response.setHeader("Content-Type", contentType);
      response.setHeader("Content-Disposition", 'attachment; filename="ctier-driving-study.ics"');
      return response.status(upstream.status).send(await upstream.text());
    }
    const html = (await upstream.text())
      .replaceAll('href="/slot/', 'href="/book/')
      .replaceAll('href="/"', 'href="/book"');
    return response.status(upstream.status).setHeader("Content-Type", "text/html; charset=utf-8").send(html);
  } catch {
    return response.status(503).send("The booking page is temporarily unavailable. Please check availability before trying again.");
  }
}
