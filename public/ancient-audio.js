// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {entryTimer} from './ancient-entry-performance.js';
const samples=new Map();let pool=[],cursor=0,unlocked=false,epoch=0;
function wav(buffer,gain=1){
 const channels=buffer.numberOfChannels,length=buffer.length,bytes=new ArrayBuffer(44+length*channels*2),view=new DataView(bytes),word=(at,text)=>{for(let i=0;i<text.length;i++)view.setUint8(at+i,text.charCodeAt(i));};
 word(0,'RIFF');view.setUint32(4,bytes.byteLength-8,true);word(8,'WAVE');word(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,channels,true);view.setUint32(24,buffer.sampleRate,true);view.setUint32(28,buffer.sampleRate*channels*2,true);view.setUint16(32,channels*2,true);view.setUint16(34,16,true);word(36,'data');view.setUint32(40,length*channels*2,true);
 const data=Array.from({length:channels},(_,i)=>buffer.getChannelData(i));for(let i=0;i<length;i++)for(let c=0;c<channels;c++){const n=Math.max(-1,Math.min(1,data[c][i]*gain));view.setInt16(44+(i*channels+c)*2,Math.round(n*(n<0?32768:32767)),true);}return URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));
}
// Render the original oscillator/filter graphs without opening a native realtime
// audio device. Cached PCM plays through a bounded media pool, like the theme.
export async function prepareAncientAudio(){
 if(pool.length)return;const end=entryTimer('startup.audio');
 try{const silence=wav({numberOfChannels:1,length:441,sampleRate:44100,getChannelData:()=>new Float32Array(441)});
 pool=Array.from({length:8},()=>{const media=new Audio(silence);media.preload='auto';media.volume=0;return {media,generation:0};});}catch{pool=[];}finally{end({available:pool.length>0});}
}
export function resumeAncientAudio(){
 if(unlocked)return;unlocked=true;
 for(const slot of pool){const generation=slot.generation;try{void slot.media.play().then(()=>{if(slot.generation===generation)slot.media.pause()}).catch(()=>{});}catch{}}
}
const soundEpochs=new Map();
export function stopAncientSound(key){soundEpochs.set(key,(soundEpochs.get(key)||0)+1);for(const slot of pool)if(slot.key===key){slot.generation++;slot.media.pause();slot.key='';}}
export async function playAncientSound(key,duration,graph,volume=1){
 if(document.hidden||!unlocked||!pool.length||typeof OfflineAudioContext==='undefined')return;const current=epoch,keyEpoch=soundEpochs.get(key)||0;
 try{
  if(!samples.has(key))samples.set(key,(async()=>{const end=entryTimer('audio.sample.'+key),context=new OfflineAudioContext(1,Math.ceil(duration*44100),44100);graph(context);const buffer=await context.startRendering();const url=wav(buffer);end();return {url,buffer,gains:new Map()};})());
  const sample=await samples.get(key);if(current!==epoch||document.hidden||(soundEpochs.get(key)||0)!==keyEpoch)return;const gain=Math.round(Math.max(0,Math.min(1,volume))*100);if(gain!==100&&!sample.gains.has(gain))sample.gains.set(gain,wav(sample.buffer,gain/100));const url=gain===100?sample.url:sample.gains.get(gain);const slot=pool[cursor++%pool.length];slot.generation++;slot.key=key;slot.media.pause();slot.media.src=url;slot.media.volume=1;slot.media.currentTime=0;void slot.media.play().catch(()=>{});
 }catch{samples.delete(key);}
}
export function stopAncientAudio(){epoch++;for(const slot of pool){slot.generation++;slot.media.pause();}}
if(typeof window!=='undefined'){window.addEventListener('pagehide',stopAncientAudio);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAncientAudio()});}
