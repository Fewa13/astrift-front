// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import fs from 'node:fs/promises';
import path from 'node:path';

const root=process.cwd(),source=path.join(root,'prototypes','azure-dragon'),target=path.join(root,'public','prototypes','azure-dragon');
await fs.rm(target,{recursive:true,force:true});
await fs.cp(source,target,{recursive:true});
const model=path.join(target,'model.js'),text=await fs.readFile(model,'utf8');
await fs.writeFile(model,text.replaceAll('../../public/three.module.js','../../three.module.js').replaceAll('../../public/ancient-skin-model.js','../../ancient-skin-model.js'));
console.log('Built Dragonblade inspection preview assets:',target);
