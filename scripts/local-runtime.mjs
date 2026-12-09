import {createRequire} from 'node:module';
import {readdir,readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
// Resolve dependencies from the installed package directory without loading its exports.
const piperDir=join(process.cwd(),'node_modules','@mintplex-labs','piper-tts-web');
const piperRequire=createRequire(join(piperDir,'package.json'));
const ortDir=dirname(piperRequire.resolve('onnxruntime-web'));
const files=(await readdir(ortDir)).filter(n=>/^ort.*\.(wasm|mjs|js)$/.test(n));
if(!files.some(n=>n.endsWith('.wasm'))||!files.includes('ort-wasm-simd-threaded.mjs')) throw Error('ONNX runtime assets missing in '+ortDir+'; inspect installed runtime version');
await mkdir('dist/ort',{recursive:true});
for(const f of files) await copyFile(join(ortDir,f),join('dist/ort',f));
let count=0;
async function patch(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory()){if(e.name!=='ort')await patch(p);continue;}if(!/\.m?js$/.test(e.name))continue;let s=await readFile(p,'utf8');s=s.replace(/(["'`])https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/onnxruntime-web\/[^/"'`]+\/([^"'`]*)\1/g,(_,q,suffix)=>{count++;return `(new URL(${JSON.stringify('../ort/'+suffix)},self.location.href).href)`;});await writeFile(p,s);}}
await patch('dist/assets');
if(!count)throw Error('Expected Piper CDN runtime URL not found; inspect bundle before deployment');
console.log(`Localized ${count} runtime URLs; copied ${files.length} runtime assets`);
