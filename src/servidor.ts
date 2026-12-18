import { createServer } from "node:http";
import { AGENT, PORT, analyze, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";
function send(res: any, code: number, body: string, ctype = "application/json"): void {
  res.writeHead(code, { "Content-Type": ctype, "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}
export function makeServer(): any {
  return createServer((req: any, res: any) => {
    if (req.method === "GET" && req.url === "/") return send(res, 200, PAGE, "text/html; charset=utf-8");
    if (req.method === "GET" && req.url === "/api/health") return send(res, 200, JSON.stringify({ ok: true, agente: AGENT, porta: PORT }));
    if (req.method === "GET" && req.url === "/api/demo") return send(res, 200, JSON.stringify(demo()));
    if (req.method === "POST" && req.url === "/api/board") {
      let data = "";
      req.on("data", (c: any) => { data += c; });
      req.on("end", () => {
        try { send(res, 200, JSON.stringify(analyze(JSON.parse(data || "{}").items))); }
        catch (e: any) { send(res, 400, JSON.stringify({ error: String(e.message || e) })); }
      });
      return;
    }
    send(res, 404, JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => console.log("ARA 2017 at http://127.0.0.1:" + PORT));
}
