import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const page=path=>readFileSync(new URL('../dist/client/'+path+'index.html',import.meta.url),'utf8');
test('company accounts separate product workflows from the individual engagement',()=>{
  for(const [slug,product] of Object.entries({terraquest:'Northern Ireland Planning Portal',loweconex:'Conex OS',sensoteq:'Sensoteq Analytix'})){
    const html=page('work/'+slug+'/');
    assert.ok(html.includes(product));
    assert.equal((html.match(/<li[ >]/g)||[]).length>=3,true);
    assert.ok(html.includes('GLEN’S CONTRIBUTION'));
    assert.ok(html.includes('HOW THE SOFTWARE WORKS'));
    assert.match(html,/fictional data/);
    assert.equal((html.match(/data-action="/g)||[]).length,3);
    assert.match(html,/href="#walkthrough"/);
  }
  const portal=page('work/terraquest/');
  assert.match(portal,/replace the existing Northern Ireland Planning Portal/);
  assert.match(portal,/Mid Ulster operates a separate service/);
  assert.match(portal,/5 December 2022/);
});
test('commercial case studies link from both galleries and identify illustrative scenes',()=>{
  const home=page(''), portfolio=page('portfolio/');
  for(const slug of ['loweconex','sensoteq','terraquest']){
    const path='work/'+slug;
    for(const gallery of [home,portfolio]) assert.ok(gallery.includes('href="/'+path+'"'));
    const detail=page(path+'/');
    assert.match(detail,/AI-generated industry illustration/);
    assert.match(detail,/alt="Illustration of /);
    assert.ok(!detail.includes('application interface"'));
  }
});
