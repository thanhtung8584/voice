export function splitText(text, max=180) {
 const chars=Array.from(text); const result=[]; let start=0;
 while(start<chars.length){let end=Math.min(start+max,chars.length); if(end<chars.length){let floor=start+Math.floor(max/3); for(let i=end-1;i>=floor;i--){if(/[.!?…\n]/u.test(chars[i])){end=i+1;break;}} if(end===start+max){for(let i=end-1;i>=floor;i--){if(/\s/u.test(chars[i])){end=i+1;break;}}}} result.push(chars.slice(start,end).join(''));start=end;} return result;
}
export async function mergeWav(blobs,speed=1){
 let fmt=null,parts=[],size=0;
 for(const blob of blobs){const b=await blob.arrayBuffer(),v=new DataView(b);const tag=(p)=>String.fromCharCode(...new Uint8Array(b,p,4));if(b.byteLength<44||tag(0)!=='RIFF'||tag(8)!=='WAVE')throw Error('WAV không hợp lệ');let f=null,d=null;for(let p=12;p+8<=b.byteLength;){const n=v.getUint32(p+4,true),s=p+8;if(s+n>b.byteLength)throw Error('WAV thiếu dữ liệu');if(tag(p)==='fmt '&&n>=16)f=new Uint8Array(b.slice(s,s+16));if(tag(p)==='data')d=blob.slice(s,s+n);p=s+n+(n%2);}if(!f||!d)throw Error('WAV thiếu định dạng');if(fmt&&f.some((x,i)=>x!==fmt[i]))throw Error('Các đoạn không cùng định dạng');fmt=f;parts.push(d);size+=d.size;}
 if(!fmt||size>0xffffffff-36)throw Error('Không thể xuất WAV hoặc vượt 4 GB');const h=new ArrayBuffer(44),v=new DataView(h),u=new Uint8Array(h);const put=(p,s)=>u.set(Array.from(s,c=>c.charCodeAt(0)),p);put(0,'RIFF');v.setUint32(4,36+size,true);put(8,'WAVE');put(12,'fmt ');v.setUint32(16,16,true);u.set(fmt,20);const rate=Math.round(v.getUint32(24,true)*speed);v.setUint32(24,rate,true);v.setUint32(28,rate*v.getUint16(32,true),true);put(36,'data');v.setUint32(40,size,true);return new Blob([h,...parts],{type:'audio/wav'});
}
