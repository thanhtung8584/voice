import * as tts from '@mintplex-labs/piper-tts-web';
import {mergeWav} from './audio.mjs';
import {modelFiles,validate} from './models';
self.onmessage=async(e:MessageEvent<{chunks:string[],voiceId:string,speed:number}>)=>{try{
 const {chunks,voiceId,speed}=e.data;const {model,config}=await modelFiles(voiceId);await validate(config);
 // Register a unique path per model revision, avoiding stale OPFS cache entries.
 const api=tts as unknown as {PATH_MAP:Record<string,string>,HF_BASE:string};
 if(!api.PATH_MAP||!api.HF_BASE)throw Error('Phiên bản Piper không xuất bảng mô hình tùy chỉnh');
 const key='ltt-'+voiceId+'-'+model.lastModified+'-'+config.lastModified;
 const path=key+'.onnx';api.PATH_MAP[key]=path;
 const original=globalThis.fetch.bind(globalThis);
 globalThis.fetch=async(input,init)=>{const u=typeof input==='string'?input:input instanceof URL?input.href:input.url;if(u===`${api.HF_BASE}/${path}`)return new Response(model);if(u===`${api.HF_BASE}/${path}.json`)return new Response(config);return original(input,init);};
 const blobs:Blob[]=[];
 for(let i=0;i<chunks.length;i++){self.postMessage({kind:'status',text:`Đang tổng hợp đoạn ${i+1}/${chunks.length}`,done:i,total:chunks.length});const wav=await tts.predict({text:chunks[i],voiceId:key as Parameters<typeof tts.predict>[0]['voiceId']});blobs.push(wav);self.postMessage({kind:'chunk',wav:await mergeWav([wav],speed)});}
 self.postMessage({kind:'done',wav:await mergeWav(blobs,speed)});
 }catch(e){self.postMessage({kind:'error',text:e instanceof Error?e.message:String(e)});}};
