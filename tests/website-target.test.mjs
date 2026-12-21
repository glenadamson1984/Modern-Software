import test from 'node:test';
import assert from 'node:assert/strict';
import {websiteTarget,compareMonth,trafficGap,leadCeiling} from '../src/lib/website-target.mjs';
test('lead ceiling covers the website first and floors wins and pennies',()=>{
  assert.deepEqual(leadCeiling(96,25,300,3600),{customers:24,balance:3600,pence:3750});
  assert.deepEqual(leadCeiling(96,12,300,3600),{customers:11,balance:-300,pence:0});
  assert.equal(leadCeiling(3,50,100,0).pence,3333);
  assert.equal(leadCeiling(48,25,300,3600).pence,0);
  for(const n of [0,-1,NaN,1.5])assert.equal(leadCeiling(n,25,300,3600),null);
});
test('steady month targets round up and flag impossible enquiry counts',()=>{
  assert.deepEqual(trafficGap(200,1,48),{required:4,extra:3,shortfall:0,percent:2});
  assert.deepEqual(trafficGap(0,0,49),{required:5,extra:5,shortfall:5,percent:null});
  assert.equal(trafficGap(3,1,12).percent,33.34);
  assert.equal(trafficGap(500,15,48).extra,0);
  assert.equal(trafficGap(32,2,null),null);
});
test('monthly checks separate zero activity from missing conversion data',()=>{
  assert.deepEqual(compareMonth(200,4,1,15),{contactRate:2,closeRate:25,remaining:3,next:'review'});
  assert.equal(compareMonth(10,0,0,12).closeRate,null);
  assert.equal(compareMonth(0,0,0,12).next,'reach');
  assert.equal(compareMonth(10,2,0,null).remaining,null);
  assert.equal(compareMonth(10,2,0,12).next,'followup');
  assert.equal(compareMonth(1,2,1,12),null);
  assert.equal(compareMonth(10,2,3,12),null);
});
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
