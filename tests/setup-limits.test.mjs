import test from 'node:test';
import assert from 'node:assert/strict';
import {setupLimits} from '../src/lib/automation.mjs';
test('setup budgets allow for running costs and never round up',()=>{
  const limits=overrides=>setupLimits({hours:10,weeks:48,hourly:25,percent:60,monthly:50,...overrides}).map(x=>x.limit);
  assert.deepEqual(limits({}),[3300,6600,13200]);
  assert.deepEqual(limits({monthly:550+50}),[0,0,0]);
  assert.deepEqual(limits({monthly:600.01}),[null,null,null]);
  assert.deepEqual(limits({hours:0.25,weeks:1,hourly:15,percent:100,monthly:0}),[1,3,7]);
});
