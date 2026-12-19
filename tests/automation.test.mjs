import test from 'node:test';
import assert from 'node:assert/strict';
import {savings} from '../src/lib/automation.mjs';
const plan=s=>savings(new URLSearchParams(s));

test('the worked example deducts recurring costs before estimating payback',()=>{
  const p=plan('');
  assert.deepEqual([p.saved,p.gross,p.annual,p.first],[288,7200,6600,3600]);
  assert.equal(p.months.toFixed(1),'5.5');
  assert.equal(plan(p.query).summary,p.summary);
});
test('a loss or break-even running cost cannot repay setup',()=>{
  assert.equal(plan('monthly=600').months,null);
  assert.equal(plan('percent=0').first,-3600);
  assert.equal(plan('hourly=0').months,null);
  assert.equal(plan('setup=0').months,0);
});
test('only supported numeric assumptions make it into a shared plan',()=>{
  const p=plan('name=private&hours=0.25&percent=200&weeks=0&monthly=-300&setup=Infinity&hourly=0.001');
  assert.deepEqual(p.inputs,{hours:0.25,weeks:48,hourly:25,percent:60,setup:3000,monthly:50});
  assert.ok(!p.query.toString().includes('private'));
});
