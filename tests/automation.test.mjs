import test from 'node:test';
import assert from 'node:assert/strict';
import {savings,pilot,trialResult,caseThreshold,cashImpact,correctionLimit} from '../src/lib/automation.mjs';
test('additional corrections consume only the time left after recovering costs',()=>{
  const {inputs}=savings(new URLSearchParams());
  assert.equal(correctionLimit(inputs,100,6,3,10),12);
  assert.equal(correctionLimit({...inputs,setup:inputs.setup+0.01},100,6,3,10),11);
  assert.equal(correctionLimit(inputs,60,6,3,10),0);
  assert.equal(correctionLimit(inputs,59,6,3,10),null);
  assert.equal(correctionLimit(inputs,100,6,3,0.1),100);
  assert.equal(correctionLimit({...inputs,hourly:0},100,6,3,10),null);
});
test('cash impact separates avoided spend from reusable staff capacity',()=>{
  const {inputs}=savings(new URLSearchParams());
  assert.deepEqual(cashImpact(inputs,0),{threshold:50,avoided:0,net:-3600,capacity:288});
  assert.deepEqual(cashImpact(inputs,50),{threshold:50,avoided:3600,net:0,capacity:144});
  assert.deepEqual(cashImpact(inputs,100),{threshold:50,avoided:7200,net:3600,capacity:0});
  assert.equal(cashImpact({...inputs,setup:3000.01},50).threshold,51);
  assert.equal(cashImpact({...inputs,hourly:0},0).threshold,null);
  assert.equal(cashImpact({...inputs,percent:0,monthly:0,setup:0},0).threshold,0);
});
test('weekly volume to cover annual costs rounds up at the penny boundary',()=>{
  const p={weeks:48,hourly:25,setup:3000,monthly:50};
  assert.equal(caseThreshold(p,6,3),60);
  assert.equal(caseThreshold({...p,setup:3000.01},6,3),61);
  assert.equal(caseThreshold(p,1.2,1.1),1800);
  assert.equal(caseThreshold(p,3,3),null);
  assert.equal(caseThreshold({...p,hourly:0},6,3),null);
  assert.equal(caseThreshold({...p,setup:0,monthly:0},3,3),0);
  assert.equal(caseThreshold({...p,setup:0,monthly:0},3,4),null);
  assert.equal(trialResult(p,75,6,3).first,900);
});
test('observed timing covers break-even, extra checks and fractional minutes',()=>{
  const inputs=plan('').inputs;
  assert.deepEqual(trialResult(inputs,60,6,3),{minutes:180,first:0});
  assert.deepEqual(trialResult(inputs,100,6,3),{minutes:300,first:2400});
  assert.deepEqual(trialResult(inputs,10,1.1,1.2),{minutes:-1,first:-3620});
  assert.deepEqual(trialResult(inputs,100,2,2),{minutes:0,first:-3600});
});
const plan=s=>savings(new URLSearchParams(s));
test('pilot finds the lowest whole percentage that covers first-year costs',()=>{
  const check=s=>pilot(plan(s).inputs);
  assert.deepEqual(check(''),{target:30,weekly:3,half:30,halfValue:0});
  assert.equal(check('setup=3000.01').target,31);
  assert.equal(check('setup=11400').target,100);
  assert.equal(check('setup=11400.01').target,null);
  assert.equal(check('hours=0').target,null);
  assert.equal(check('hourly=0&setup=0&monthly=0').target,0);
  assert.equal(check('percent=61').halfValue,60);
  assert.equal(check('hours=0.25&weeks=1&hourly=0.12&monthly=0&setup=0.03').target,100);
});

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
