// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {CODE_HELP_SECTIONS} from './codehelp-data.js';
import {MAP_HELP_SIGNATURES} from './codehelp-details.js';
export function fullMapScriptReference(){return [
 'ASTRIFT — Full MapScript Reference / 完整语法参考',
 'Authoritative syntax: ancient-map-script.ts, ancient-map-gameplay.ts, ancient-map-expressions.ts, ancient-map-runtime.ts and AncientWorld event dispatch.',
 '21 event types; 22 gameplay extension commands. This is MapScript, not JavaScript. All Copy example programs compile independently; editor objects and safe map positions are environmental prerequisites.',
 '全部21种事件、22条扩展指令。复制示例是独立可编译的MapScript；物体和安全坐标仍依赖实际编辑器场景。',
 '\nCOMMAND SIGNATURES / 全部参数顺序\n[] = optional, | = alternatives, ... = repetition; do not paste notation literally. / []可选、|择一、...重复，不照抄说明符号。\n'+MAP_HELP_SIGNATURES,
 ...CODE_HELP_SECTIONS.map(s=>'\n## '+s.name[1]+' / '+s.name[0]+'\n'+s.entries.map(e=>'\n'+e.syntax+'\nZH: '+e.zh+'\nEN: '+e.en+(e.example?'\nMapScript example / 完整示例:\n```mapscript\n'+e.example+'\n```':'')).join('\n'))
].join('\n')+'\n';}
export async function copyReference(text){try{await navigator.clipboard.writeText(text);return true}catch{const area=document.createElement('textarea');area.value=text;area.setAttribute('aria-label','Select and copy reference');area.style.cssText='position:fixed;left:0;top:0;width:100%;height:60vh;z-index:9999';document.body.append(area);area.focus();area.select();let copied=false;try{copied=document.execCommand('copy')}catch{}if(copied)area.remove();return copied;}}
