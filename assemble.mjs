// Restore the exact standalone V15 HTML from its lossless asset bundle.
export function base85(bytes) {
  if (bytes.length % 4) throw Error("Invalid survey size");
  const codes = Array.from({length:85}, (_,i) => i+33+(i>=27?1:0)+(i>=28?1:0));
  const chars = new Uint8Array(bytes.length/4*5);
  for(let i=0,k=0;i<bytes.length;i+=4,k+=5){
    let v=bytes[i]*16777216+(bytes[i+1]<<16)+(bytes[i+2]<<8)+bytes[i+3];
    for(let j=4;j>=0;j--){chars[k+j]=codes[v%85];v=Math.floor(v/85)}
  }
  return new TextDecoder().decode(chars);
}
function base64(b) {
  if(typeof b.toBase64==="function") return b.toBase64();
  let out="";
  for(let i=0;i<b.length;i+=24576) out+=btoa(String.fromCharCode(...b.subarray(i,i+24576)));
  return out;
}
export async function digest(bytes) {
  const a=await crypto.subtle.digest("SHA-256",bytes);
  return Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,"0")).join("");
}
export async function assemble(manifest,read,progress=()=>{}) {
  let count=0, total=0;
  const work=[];
  const buffers=manifest.parts.map(({files,bytes})=>{
    total+=bytes;
    const slices=[];
    files.forEach((file,i)=>work.push(async()=>{
      const b=await read(file);
      slices[i]=b;
      progress(count+=b.length,total);
    }));
    return slices;
  });
  async function worker(){while(work.length) await work.shift()()}
  await Promise.all(Array.from({length:6},worker));
  const tags=new Map();
  let source="";
  for(let i=0;i<manifest.parts.length;i++){
    const {name,bytes,sha256}=manifest.parts[i];
    const b=new Uint8Array(bytes);
    let offset=0;
    for(const slice of buffers[i]){b.set(slice,offset);offset+=slice.length}
    buffers[i]=null;
    if(offset!==bytes||await digest(b)!==sha256) throw Error("Invalid asset "+name);
    if(name==="template.html.gz"){
      const stream=new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"));
      source=await new Response(stream).text();
    }else tags.set(name.slice(0,name.lastIndexOf(".")),name==="structures.gz"?base85(b):base64(b));
  }
  const html=source.replace(/\{\{([\w.-]+)\}\}/g,(match,id)=>tags.get(id)??match);
  tags.clear();
  if(await digest(new TextEncoder().encode(html))!==manifest.sha256) throw Error("V15 integrity check failed");
  return html;
}

