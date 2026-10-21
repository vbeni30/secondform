import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const htmlPath = path.join(root, "second-form-website", "dist", "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const match = html.match(/<body>([\s\S]*)<\/body>/i);
if (!match) throw new Error("Could not find <body> in index.html");

let body = match[1].trim();
body = body.replace(/src="assets\//g, 'src="/assets/');
body = body.replace(/href="assets\//g, 'href="/assets/');

fs.mkdirSync(path.join(root, "app"), { recursive: true });
const out = `export const siteBodyHtml = ${JSON.stringify(body)};\n`;
fs.writeFileSync(path.join(root, "app", "site-body.ts"), out);
console.log("Wrote app/site-body.ts", body.length, "chars");
