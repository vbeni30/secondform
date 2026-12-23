import fs from "node:fs";
import path from "node:path";

const root = path.resolve(".");
const files = [
  "app/site-body.ts",
  "public/app.js",
  "public/sections.css",
  "second-form-website/dist/index.html",
  "second-form-website/dist/app.js",
  "second-form-website/dist/sections.css",
  "README.md",
  "second-form-website/README.md",
  "second-form-website/START-HERE.txt",
];

const pairs = [
  ["second form.", "Internova Lab."],
  ["second form<span", "Internova Lab<span"],
  ["Second Form, return", "Internova Lab, return"],
  ["Second Form scroll", "Internova Lab scroll"],
  ["Second Form home", "Internova Lab home"],
  ["04 / THE SECOND FORM", "04 / TRANSFORMATION"],
  [
    "<h2>Let\u2019s give your<br>website its<br><em>second form.</em></h2>",
    "<h2>Let\u2019s give your<br>website its<br><em>next chapter.</em></h2>",
  ],
  ["The same business. <em>A second form.</em>", "The same business. <em>A whole new feeling.</em>"],
  ["Second Form", "Internova Lab"],
  ["second-form-website-enquiry", "internova-lab-website-enquiry"],
  ["Working studio name · Private concept", "Internova Lab"],
  ["Working studio name · Concept project", "Internova Lab"],
];

for (const rel of files) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    console.log("skip", rel);
    continue;
  }
  let text = fs.readFileSync(file, "utf8");
  for (const [from, to] of pairs) {
    text = text.split(from).join(to);
  }
  fs.writeFileSync(file, text);
  console.log("ok", rel);
}