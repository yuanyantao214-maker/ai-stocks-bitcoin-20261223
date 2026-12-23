import { mkdirSync, writeFileSync } from "node:fs"; import { join } from "node:path";
const LINE="AI stocks win: Bitcoin needs new believers, AI just needs every office to renew the software it already cannot work without.";
function norm(t){return t.split(/\s+/).filter(Boolean).join(" ");}
function check(line){ if(line.length>180) throw new Error("too long"); if(line.includes("\n")) throw new Error("one line"); if(!/AI stocks/i.test(line)||!/Bitcoin/i.test(line)) throw new Error("both sides"); return line; }
const line=check(norm(LINE)); const dir=process.env.MAKEFUN_OUTPUT_DIR?.trim()||"/output"; mkdirSync(dir,{recursive:true}); writeFileSync(join(dir,"entry.txt"),line+"\n","utf8"); console.log(line);
