// Run with Node.js 22+ to restore the original, self-contained Tokyo Rail V13.
import {readFile,writeFile} from "node:fs/promises";
import {assemble} from "./assemble.mjs";
const read=path=>readFile(new URL(path,import.meta.url));
const manifest=JSON.parse(await read("manifest.json"));
const html=await assemble(manifest,read);
await writeFile("Tokyo-Rail.html",html,{flag:"wx"});
console.log("Tokyo-Rail.html  SHA-256",manifest.sha256);

