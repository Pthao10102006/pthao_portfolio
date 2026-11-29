import assert from 'node:assert/strict';
import { readFile, readdir, stat, open } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../content/projects.mjs';
import { profile } from '../content/profile.mjs';
const root=path.resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const knownRoles=new Set(profile.roles.map(x=>x.id));
const slugs=new Set();
for(const p of projects){
  assert(!slugs.has(p.slug),`Duplicate slug ${p.slug}`);slugs.add(p.slug);
  assert(p.title&&p.summary&&p.contribution.length&&p.sections.length,`Incomplete case ${p.slug}`);
  assert(p.roles.every(r=>knownRoles.has(r)),`Unknown role on ${p.slug}`);
  const documentIDs=new Set();
  for(const document of p.documents){
    assert(!documentIDs.has(document.id),`Duplicate document ID on ${p.slug}`);documentIDs.add(document.id);
    assert(document.title&&document.description&&document.pdfPath.startsWith(`assets/documents/${p.slug}/`),`Invalid document on ${p.slug}`);
    for(const publicPath of [document.pdfPath,document.originalPath].filter(Boolean)){
      const file=path.resolve(root,publicPath);
      assert(file.startsWith(path.join(root,'assets','documents')+path.sep),`Document outside public assets: ${publicPath}`);
      assert((await stat(file)).size>100,`Empty document: ${publicPath}`);
    }
    const file=await open(path.join(root,document.pdfPath),'r');
    try{const header=Buffer.alloc(5);await file.read(header,0,5,0);assert.equal(header.toString(),'%PDF-',`Invalid PDF ${document.pdfPath}`);}finally{await file.close();}
  }
  if(p.slug==='apollo')assert.equal(p.documents.length,0,'Apollo report must not be published');
  for(const section of p.sections){assert(section.id&&section.title&&section.body?.length,`Incomplete section ${p.slug}`);}
}
let pages=0,localLinks=0;
async function walk(folder){for(const item of await readdir(folder,{withFileTypes:true})){
  const filename=path.join(folder,item.name);if(item.isDirectory()){await walk(filename);continue;}
  if(!filename.endsWith('.html'))continue;
  pages++;
  const html=await readFile(filename,'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`One H1 required: ${filename}`);
  assert(html.includes('name="description"'),`Missing description: ${filename}`);
  assert(!/your-github|your-linkedin|your-portfolio|resume\.pdf|CONTENT REQUIRED|\bTBD\b/.test(html),`Placeholder in ${filename}`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,`Duplicate IDs in ${filename}`);
  for(const match of html.matchAll(/\b(?:href|src)="([^"]*)"/g)){
    const ref=match[1];if(!ref||/^(https?:|mailto:|data:)/.test(ref))continue;
    const [filePart,fragment]=ref.split('#');
    const pathname=filePart.split('?')[0];
    const target=pathname?path.resolve(path.dirname(filename),decodeURIComponent(pathname)):filename;
    assert(target.startsWith(root+path.sep)||target===root,`Escaping root ${ref}`);
    assert((await stat(target)).isFile(),`Missing target ${ref} in ${filename}`);localLinks++;
    if(fragment&&target.endsWith('.html')){
      const targetHTML=target===filename?html:await readFile(target,'utf8');
      assert(targetHTML.includes(`id="${fragment}"`),`Missing anchor ${ref} in ${filename}`);
    }
  }
}}
await walk(root);
assert.equal(pages,projects.length+2);
const home=await readFile(path.join(root,'index.html'),'utf8');
assert.equal((home.match(/data-slug=/g)||[]).length,projects.length,'All projects must appear on homepage');
let documentCount=0;
for(const project of projects){const html=await readFile(path.join(root,`projects/${project.slug}.html`),'utf8');assert.equal((html.match(/class="document-card"/g)||[]).length,project.documents.length,`Document card count ${project.slug}`);documentCount+=project.documents.length;}
assert(!(await readdir(path.join(root,'assets','documents'))).includes('apollo'),'Apollo file assets must not be published');
console.log(`Passed: ${projects.length} project records; ${pages} HTML pages; ${documentCount} PDF documents; ${localLinks} local links and anchors. No placeholder CV/GitHub links.`);
