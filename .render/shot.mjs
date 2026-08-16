// Temporary CDP screenshot driver: navigate, scroll, capture.
import { writeFileSync } from "node:fs";

const [url, out, scrollY = "0", w = "1440", h = "900", inject = ""] = process.argv.slice(2);

const targets = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));

let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg.result);
    pending.delete(msg.id);
  }
});
const send = (method, params = {}) =>
  new Promise((res) => {
    const n = ++id;
    pending.set(n, res);
    ws.send(JSON.stringify({ id: n, method, params }));
  });

await send("Emulation.setDeviceMetricsOverride", {
  width: +w,
  height: +h,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.enable");
await send("Page.navigate", { url });
await new Promise((r) => setTimeout(r, 2500));
await send("Runtime.evaluate", {
  expression: `document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,${+scrollY});`,
});
await new Promise((r) => setTimeout(r, 1600));
if (inject) {
  const res = await send("Runtime.evaluate", { expression: inject, returnByValue: true });
  console.log("inject:", JSON.stringify(res.result?.value ?? res.exceptionDetails ?? null));
  await new Promise((r) => setTimeout(r, 600));
}
const shot = await send("Page.captureScreenshot", { format: "png", fromSurface: true });
writeFileSync(out, Buffer.from(shot.data, "base64"));
console.log("wrote", out, shot.data.length);
ws.close();
process.exit(0);
