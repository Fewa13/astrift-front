// Canonical, Git-tracked source for the astrift.com root homepage.
import {copyFile} from 'node:fs/promises';
for(const name of ['index.html','style.css'])await copyFile(new URL('../official-site/'+name,import.meta.url),new URL('../../astrift-hub/public/'+name,import.meta.url));
console.log('Official homepage staged for astrift.com');
