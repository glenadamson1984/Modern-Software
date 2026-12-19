import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const page=path=>readFileSync(new URL('../dist/client/'+path+'index.html',import.meta.url),'utf8');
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
