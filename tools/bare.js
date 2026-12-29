/* Takes the comments out of the program before it goes into the app: they are for whoever reads the source, and they are a tenth of its size.
   node tools/bare.js <file>   prints the program without them. Strings, templates and regular expressions are left as they are. */
const fs = require("fs"), vm = require("vm");
function bare(s) {
  let out = "", i = 0; const n = s.length, done = [], deep = [];      /* deep: the open braces inside a template's ${ } */
  const quote = q => { const from = i++; while (i < n && s[i] !== q) i += s[i] === "\\" ? 2 : 1; out += s.slice(from, ++i); };
  const template = () => { const from = i; while (i < n) { if (s[i] === "\\") { i += 2; continue; } if (s[i] === "`") { i++; out += s.slice(from, i); return; } if (s[i] === "$" && s[i + 1] === "{") { i += 2; out += s.slice(from, i); deep.push(0); return; } i++; } };
  const regex = () => { const from = i++; let set = false; while (i < n && (set || s[i] !== "/")) { if (s[i] === "\\") i++; else if (s[i] === "[") set = true; else if (s[i] === "]") set = false; i++; } i++; while (/[a-z]/.test(s[i])) i++; out += s.slice(from, i); };
  while (i < n) {
    if (out.length > 9000) { done.push(out.slice(0, -500)); out = out.slice(-500); }
    const c = s[i];
    if (c === "/" && s[i + 1] === "*") { const e = s.indexOf("*/", i + 2) + 2; if (e < 2) throw new Error("a comment without an end"); const two = s.slice(i, e).includes("\n"); i = e; if (two) { out = out.replace(/[ \t]+$/, ""); if (!out.endsWith("\n")) out += "\n"; } else out += " "; continue; }
    if (c === "/" && s[i + 1] === "/") { while (i < n && s[i] !== "\n") i++; continue; }
    if (c === '"' || c === "'") { quote(c); continue; }
    if (c === "`") { out += c; i++; template(); continue; }
    if (c === "/" && /(^|[(,=:\[!&|?{};+\-*%<>~^]|\b(return|typeof|case|in|of|void|delete))\s*$/.test(out.slice(-40))) { regex(); continue; }
    if (c === "\n") { out = out.replace(/[ \t]+$/, ""); if (!out.endsWith("\n")) out += c; i++; continue; }
    if (deep.length && c === "{") deep[deep.length - 1]++;
    if (deep.length && c === "}") { if (!deep[deep.length - 1]) { deep.pop(); out += c; i++; template(); continue; } deep[deep.length - 1]--; }
    out += c; i++;
  }
  return done.join("") + out;
}
module.exports = bare;
if (require.main === module) { const s = fs.readFileSync(process.argv[2], "utf8"), b = bare(s); new vm.Script(b); process.stdout.write(b); }
