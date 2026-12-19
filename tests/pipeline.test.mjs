import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sampleDeals,stats,updateDeal,due} from '../src/lib/pipeline.mjs';
test('Sales totals exclude closed deals and follow-ups move with the next action',()=>{
 const deals=sampleDeals();
 assert.deepEqual(stats(deals),{open:28000,won:4600,due:2});
 const first=deals[0];
 deals[0]=updateDeal(first,{...first,day:3,task:'Site visit'},true);
 assert.equal(due(deals[0]),false);
 assert.match(deals[0].history[0],/Completed review quote.*Site visit/);
 deals[0]=updateDeal(deals[0],{...first,stage:'Won',value:8700});
 assert.deepEqual(stats(deals),{open:19600,won:13300,due:1});
 deals[0]=updateDeal(deals[0],{...first,stage:'Lost'});
 assert.equal(stats(deals).won,4600);
 assert.equal(due(updateDeal(deals[0],first)),true);
 assert.throws(()=>updateDeal(first,{...first,value:-2}));
 assert.deepEqual(sampleDeals()[0],first);
});
