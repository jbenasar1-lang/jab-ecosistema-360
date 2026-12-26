import {cpSync,mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const dist='dist';mkdirSync(dist,{recursive:true});
for(const f of ['index.html','app.js','modelo.js','style.css','3d360','tecnologia360','panel']) cpSync(f,join(dist,f),{recursive:true});
mkdirSync(join(dist,'assets'),{recursive:true});
for(const f of readdirSync('assets')) {if(f.endsWith('.webp.b64')){const bytes=Buffer.from(readFileSync(join('assets',f),'utf8').trim(),'base64');if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP')throw new Error('Invalid WebP: '+f);writeFileSync(join(dist,'assets',f.slice(0,-4)),bytes);}else cpSync(join('assets',f),join(dist,'assets',f));}
writeFileSync(join(dist,'_headers'),'/panel/*\n  X-Robots-Tag: noindex, nofollow\n  Cache-Control: no-store\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n');
console.log('JAB ready for deployment');

// SEO: publicar los archivos del repositorio sin sobrescribir sus URLs canónicas.
for (const f of ['sitemap.xml', 'robots.txt']) cpSync(f, join(dist, f));
