import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { request } from "node:http";
import { createServer } from "node:https";
import { tmpdir } from "node:os";
import { join } from "node:path";

// WebKit upgrades insecure subresources under the deployed CSP. Keep the
// policy active by serving the production preview over loopback HTTPS.
const directory = mkdtempSync(join(tmpdir(), "portfolio-test-tls-"));
const key = join(directory, "key.pem");
const cert = join(directory, "cert.pem");
let tls;
try {
  execFileSync(
    "openssl",
    [
      "req",
      "-x509",
      "-newkey",
      "rsa:2048",
      "-nodes",
      "-days",
      "1",
      "-subj",
      "/CN=127.0.0.1",
      "-addext",
      "subjectAltName=IP:127.0.0.1",
      "-keyout",
      key,
      "-out",
      cert,
    ],
    { stdio: "ignore" },
  );
  tls = { key: readFileSync(key), cert: readFileSync(cert) };
} finally {
  rmSync(directory, { recursive: true, force: true });
}

createServer(tls, (incoming, outgoing) => {
  const upstream = request(
    {
      hostname: "127.0.0.1",
      port: 4321,
      path: incoming.url,
      method: incoming.method,
      headers: { ...incoming.headers, host: "127.0.0.1:4321" },
    },
    (response) => {
      outgoing.writeHead(response.statusCode ?? 502, response.headers);
      response.pipe(outgoing);
    },
  );
  upstream.on("error", () => {
    if (!outgoing.headersSent) outgoing.writeHead(502);
    outgoing.end();
  });
  incoming.pipe(upstream);
}).listen(4323, "127.0.0.1");
