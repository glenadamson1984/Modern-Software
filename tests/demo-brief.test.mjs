import test from 'node:test';
import assert from 'node:assert/strict';
import {examples,products,demoBrief} from '../src/lib/demo-brief.mjs';
test('Independent products offer editable briefs with only the requested features',()=>{
 const cards=readFileSync(new URL('../src/components/modern/ProductUpdates.astro',import.meta.url),'utf8');
 for(const [id,[service,name,,options]] of products){
  assert.ok(cards.includes('/contact?service='+encodeURIComponent(service)+'#product='+id));
  const {draft}=demoBrief(id,service,[options[2],'unexpected']);
  assert.ok(draft.includes(name)&&draft.includes(options[2].toLowerCase()));
  assert.doesNotMatch(draft,/demo|unexpected/);
  assert.equal(demoBrief(id,'Bespoke software'),null);
 }
});
import {readFileSync} from 'node:fs';
test('Demo handoff uses known services and only the selected public features',()=>{
 for(const [id,[service,name,,options]] of examples){
  const page=readFileSync(new URL('../src/pages/demos/'+id+'.astro',import.meta.url),'utf8');
  assert.ok(page.includes('/contact?service='+encodeURIComponent(service)+'#demo='+id));
  const {draft}=demoBrief(id,service,[options[1],'unknown']);
  assert.ok(draft.includes(name)&&draft.includes(options[1].toLowerCase()));
  assert.ok(!draft.includes('unknown')&&!draft.includes(options[0].toLowerCase()));
  assert.equal(demoBrief(id,'Other'),null);
 }
 assert.equal(demoBrief('constructor',''),null);
});
