// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {mkdir, readFile, writeFile, copyFile} from 'node:fs/promises';

const source = new URL('../../astrift-html/Astrift-DevBuildAncient.html', import.meta.url);
const output = new URL('../.dev-hosting/', import.meta.url);
const html = await readFile(source, 'utf8');
const endpoint = 'https://play.astrift.com/api/devbuild/redeem';
if (!html.includes(endpoint)) throw new Error('DevBuild redemption endpoint missing from HTML');
await mkdir(output, {recursive:true});
await writeFile(new URL('index.html', output), html.replace(endpoint, '/api/devbuild/redeem'));

// Code Help stays readable on this host, including its AI-friendly static reference.
for(const file of ['codehelp.html','codehelp.css','codehelp.js','codehelp-data.js','codehelp-details.js','codehelp-export.js','codehelp-full.html','codehelp-full.js','codehelp.txt'])await copyFile(new URL('../public/'+file,import.meta.url),new URL(file,output));
await mkdir(new URL('codehelp/',output),{recursive:true});await copyFile(new URL('../public/codehelp.html',import.meta.url),new URL('codehelp/index.html',output));
