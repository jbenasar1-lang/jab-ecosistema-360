import {cpSync,mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const dist='dist';mkdirSync(dist,{recursive:true});
for(const f of ['index.html','app.js','modelo.js','style.css','3d360','tecnologia360','panel']) cpSync(f,join(dist,f),{recursive:true});
mkdirSync(join(dist,'assets'),{recursive:true});
for(const f of readdirSync('assets')) {if(f.endsWith('.webp.b64')){const bytes=Buffer.from(readFileSync(join('assets',f),'utf8').trim(),'base64');if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP')throw new Error('Invalid WebP: '+f);writeFileSync(join(dist,'assets',f.slice(0,-4)),bytes);}else cpSync(join('assets',f),join(dist,'assets',f));}
writeFileSync(join(dist,'_headers'),'/panel/*\n  X-Robots-Tag: noindex, nofollow\n  Cache-Control: no-store\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n');
console.log('JAB ready for deployment');

// SEO: indexar exclusivamente las tres páginas públicas; el panel conserva noindex.
writeFileSync(join(dist,'sitemap.xml'),"<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n  <url><loc>https://jab-ecosistema-360.pages.dev/</loc></url>\n  <url><loc>https://jab-ecosistema-360.pages.dev/3d360/</loc></url>\n  <url><loc>https://jab-ecosistema-360.pages.dev/tecnologia360/</loc></url>\n</urlset>\n");
writeFileSync(join(dist,'robots.txt'),"User-agent: *\nAllow: /\nSitemap: https://jab-ecosistema-360.pages.dev/sitemap.xml\n");
