import test from 'node:test';
import assert from 'node:assert/strict';
import {budget,sample,forecast,net} from '../src/lib/forecast.mjs';
test('March cash rolls into April and machinery is paid once in May',()=>{
  assert.equal(net(budget),3200);
  assert.equal(net(sample),1700);
  const flat=forecast(sample,0);
  assert.equal(flat[0].balance,11400);
  assert.equal(flat[5].balance,19900);
  const stress=forecast(sample,0,1000,15000);
  assert.equal(stress[0].balance,10400);
  assert.equal(stress[1].balance,-3900);
  assert.equal(stress[5].balance,-1100);
});
test('Sales and materials scale together while fixed costs stay flat',()=>{
 const model=forecast([10000,2000,4000,1000],10);
 assert.deepEqual(model[1],{month:'May',receipts:12100,payments:7420,balance:19480});
 assert.equal(forecast([0,0,0,0])[5].balance,8000);
});
