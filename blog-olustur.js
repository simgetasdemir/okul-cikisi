// index.html içindeki POSTS listesinden her yazı için ayrı bir sayfa üretir.
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
(async()=>{
 const src=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
 const base=src.match(/rel="canonical" href="([^"]+)"/)[1];
 const css=src.match(/<style>[\s\S]*?<\/style>/)[0].replaceAll('[href="#iletisim"]','[href$="#iletisim"]');
 const links=src.match(/<link rel="(?:icon|stylesheet)"[^>]*>/g).join('\n');
 const b=await chromium.launch(),p=await b.newPage();
 await p.goto('file://'+path.join(__dirname,'index.html'));
 const ids=await p.$$eval('#last a',a=>a.map(x=>x.getAttribute('href').replace('.html','')));
 const esc=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
 for(const id of ids){
  const o=await p.$eval(`#last a[href="${id}.html"] p`,e=>e.textContent);
  await p.evaluate(i=>{location.hash=i},id);await p.waitForSelector('#blog-view .post');
  const d=await p.evaluate(()=>({t:document.querySelector('.post h1').textContent,h:document.querySelector('header .top').outerHTML,a:document.querySelector('.post').outerHTML,f:document.querySelector('footer').outerHTML}));
  await p.evaluate(()=>{location.hash=''});await p.waitForSelector('#blog-view .post',{state:'hidden'});
  const u=base+id+'.html',fix=x=>x.replace(/href="#/g,'href="./#');
  const ld=JSON.stringify({'@context':'https://schema.org','@type':'BlogPosting',headline:d.t,description:o,url:u,inLanguage:'tr',author:{'@type':'Person',name:'Simge Konuk'}});
  fs.writeFileSync(path.join(__dirname,id+'.html'),`<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8">
<title>${esc(d.t)} | Antikyol Özel Ders</title>
<meta name="description" content="${esc(o)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="${u}"><meta property="og:title" content="${esc(d.t)}"><meta property="og:description" content="${esc(o)}"><meta property="og:url" content="${u}"><meta property="og:type" content="article">
<script type="application/ld+json">${ld}</script>
${links}
${css}</head><body>
<header class="navy">${fix(d.h)}</header>
<main class="band">${fix(d.a)}</main>
${fix(d.f)}
</body></html>
`)}
 fs.writeFileSync(path.join(__dirname,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['',...ids.map(i=>i+'.html')].map(x=>`<url><loc>${base}${x}</loc></url>`).join('\n')}\n</urlset>\n`);
 fs.writeFileSync(path.join(__dirname,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`);
 await b.close();console.log(ids);
})();
