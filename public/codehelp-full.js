// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {copyReference,fullMapScriptReference} from './codehelp-export.js';
const status=document.getElementById('copy-status');
document.getElementById('copy-all').onclick=async()=>{status.textContent=await copyReference(fullMapScriptReference())?'已复制 / Copied':'请选中文字复制 / Select text to copy';};
for(const button of document.querySelectorAll('[data-copy-example]'))button.onclick=async()=>{button.textContent=await copyReference(button.previousElementSibling.textContent)?'已复制 / Copied':'请选中文字复制 / Select text to copy';};
