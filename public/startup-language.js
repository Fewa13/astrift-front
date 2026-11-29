// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
let pending;
export function chooseStartupLanguage(){
 let saved,chosen;try{saved=localStorage.getItem('astrift.language.v1');chosen=localStorage.getItem('astrift.language.choice.v1')}catch{}
 if(chosen==='1'&&(saved==='zh'||saved==='en'))return Promise.resolve(saved);
 if(pending)return pending;
 pending=new Promise(resolve=>{
  const dialog=document.createElement('dialog');dialog.id='astriftLanguageChoice';dialog.setAttribute('data-no-translate','');dialog.setAttribute('aria-labelledby','astriftLanguageTitle');
  dialog.style.cssText='max-width:min(460px,88vw);box-sizing:border-box;padding:32px;border:1px solid #82cbc8;border-radius:14px;background:#101f2b;color:#eef8f8;font:16px system-ui;text-align:center;box-shadow:0 20px 100px #000b';
  dialog.innerHTML='<h1 id="astriftLanguageTitle" style="font-size:24px;margin:0 0 12px">选择语言 / Choose language</h1><p style="color:#aec8d1;line-height:1.7;margin:0 0 24px">之后可以在设置中更改。<br>You can change this later in Settings.</p><div style="display:flex;justify-content:center;gap:16px;flex-wrap:wrap"><button type="button" lang="zh-CN" data-language="zh">中文</button><button type="button" lang="en" data-language="en">English</button></div>';
  for(const button of dialog.querySelectorAll('button')){
   button.style.cssText='min-width:140px;min-height:52px;padding:12px 20px;border:1px solid #9bcac9;border-radius:8px;background:#203e49;color:#f1ffff;font:600 18px system-ui;cursor:pointer';
   button.onclick=()=>{const value=button.dataset.language;try{localStorage.setItem('astrift.language.v1',value);localStorage.setItem('astrift.language.choice.v1','1');localStorage.setItem('astrift.language.firstChoice.pending',value)}catch{}document.documentElement.lang=value==='zh'?'zh-CN':'en';window.dispatchEvent(new Event('astrift:language-changed'));dialog.close();dialog.remove();resolve(value)};
  }
  dialog.addEventListener('cancel',event=>event.preventDefault());document.body.append(dialog);dialog.showModal();
 });
 return pending;
}
