// Local-only diagnostics: no account data or telemetry is transmitted.
const samples=[];
export function entryTimer(stage,start=performance.now()){
 return (detail={})=>{const row={stage,start,ms:performance.now()-start,...detail};samples.push(row);if(samples.length>200)samples.shift();performance.measure?.('ancient:'+stage,{start,end:performance.now()});return row;};
}
export const yieldEntry=()=>new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));
export async function entryStage(stage,work){const end=entryTimer(stage);try{return await work()}finally{end()}}
if(typeof window!=='undefined'){
 const localSamples=()=>[...samples.map(row=>({...row})),...performance.getEntriesByType('resource').filter(r=>/ancient-client\.js/.test(r.name)).map(r=>({stage:'startup.moduleFetch',ms:r.duration,start:r.startTime})),...performance.getEntriesByType('navigation').map(r=>({stage:'document.domReady',ms:r.domContentLoadedEventEnd,start:r.startTime}))];
 window.ancientEntryPerformance=()=>{const result=localSamples();for(const entry of performance.getEntriesByType('measure'))if(entry.name.startsWith('ancient:iframe.')&&!result.some(row=>row.stage===entry.name.slice(8)&&row.start===entry.startTime))result.push({stage:entry.name.slice(8),start:entry.startTime,ms:entry.duration});for(const frame of document.querySelectorAll('iframe'))try{if(frame.contentWindow!==window)result.push(...(frame.contentWindow.ancientEntryPerformance?.()||[]).map(row=>({...row,frame:true})))}catch{}return result;};
 if(typeof PerformanceObserver!=='undefined'&&PerformanceObserver.supportedEntryTypes?.includes('longtask'))new PerformanceObserver(list=>{for(const item of list.getEntries()){samples.push({stage:'longtask',ms:item.duration,start:item.startTime});if(samples.length>200)samples.shift()}}).observe({type:'longtask',buffered:true});
}
