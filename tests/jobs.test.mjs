import test from 'node:test';
import assert from 'node:assert/strict';
import {priceJob,money} from '../src/lib/jobs.mjs';

test('job quotes calculate in pennies and round once for fractional labour',()=>{
  assert.equal(money(priceJob(3,55,70).total),'£235.00');
  assert.deepEqual(priceJob(1.5,45.15,11.2),{labour:6773,parts:1120,total:7893});
  for(const bad of [[0,1,1],[1.3,10,0],[1,-1,100],[1,1,-1],[NaN,100,0]])assert.equal(priceJob(...bad),null);
});
