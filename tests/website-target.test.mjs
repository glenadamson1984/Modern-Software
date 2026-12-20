import test from 'node:test';
import assert from 'node:assert/strict';
import {websiteTarget} from '../src/lib/website-target.mjs';
const example={build:3000,monthly:50,contribution:300,win:25,contact:2};
test('first-year costs and conversion targets',()=>{
  assert.deepEqual(websiteTarget(example),{spend:3600,customers:12,enquiries:48,visits:2400});
  assert.deepEqual(websiteTarget({...example,build:3001,win:30,contact:3}),{spend:3601,customers:13,enquiries:44,visits:1467});
});
test('zero inputs leave feasible steps visible without dividing by zero',()=>{
  assert.equal(websiteTarget({...example,contribution:0}).customers,null);
  assert.deepEqual(websiteTarget({...example,win:0}),{spend:3600,customers:12,enquiries:null,visits:null});
  assert.equal(websiteTarget({...example,contact:0}).visits,null);
  assert.equal(websiteTarget({...example,monthly:0,build:0,win:0}).visits,0);
});
