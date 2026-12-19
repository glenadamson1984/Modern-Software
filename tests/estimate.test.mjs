import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate, projects, options} from '../src/lib/estimate.mjs';

test('the published salon example includes booking once',()=>{
  const salon=estimate(new URLSearchParams('type=site&booking=1&booking=1'));
  assert.deepEqual([salon.low,salon.high,salon.total],[6,12,'£2,700 – £5,400']);
});

test('every project and feature combination round-trips with a custom rate',()=>{
  for(const type of Object.keys(projects)) for(let mask=0;mask<32;mask++){
    const q=new URLSearchParams({type,rate:'500'});
    Object.keys(options).forEach((key,i)=>{if(mask&(1<<i))q.set(key,'1')});
    const plan=estimate(q);
    assert.equal(estimate(plan.query).brief,plan.brief);
    assert.ok(plan.low<plan.high && plan.rate===500);
    assert.equal(plan.features.length,q.size-2);
  }
});

test('unknown input never enters the quote or share link',()=>{
  for(const rate of ['Infinity','-6','100.01','2001','']){
    const plan=estimate(new URLSearchParams({type:'__proto__',rate,details:'private'}));
    assert.equal(plan.query.toString(),'type=site&rate=450');
    assert.ok(!plan.brief.includes('private'));
  }
});
