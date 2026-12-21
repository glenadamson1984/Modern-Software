import test from 'node:test';
import assert from 'node:assert/strict';
import {compareCosts,yearlyCosts,renewalScenario} from '../src/lib/ownership.mjs';
const sample={users:20,licence:45,setup:1500,extras:100,build:18000,support:350,years:3};
test('renewal ceiling includes setup once and rounds each seat at each renewal',()=>{
 assert.deepEqual(renewalScenario(sample,0),{maximum:35.41,cost:37500});
 assert.equal(renewalScenario(sample,10).cost,40848);
 assert.equal(renewalScenario({...sample,years:1},20).cost,13500);
 assert.equal(renewalScenario({...sample,setup:40000},5).maximum,null);
 assert.equal(renewalScenario({...sample,setup:27000},5).maximum,0);
 const {maximum}=renewalScenario(sample,5);
 const bill=(a,b,c)=>5100+240*(a+b+c);
 assert.equal(maximum,33.70);
 assert.ok(bill(33.70,35.39,37.16)<=30600);
 assert.ok(bill(33.71,35.40,37.17)>30600);
});
test('year-end costs include setup once and show changes in the cheaper option',()=>{
 assert.deepEqual(yearlyCosts(sample),[
   {years:1,buy:13500,bespoke:22200,difference:-8700},
   {years:2,buy:25500,bespoke:26400,difference:-900},
   {years:3,buy:37500,bespoke:30600,difference:6900}
 ]);
 assert.equal(yearlyCosts({...sample,years:1,build:9300})[0].difference,0);
});
test('first strictly cheaper team size handles exact ties, zero fees and limits',()=>{
 assert.match(compareCosts(sample).seats,/from 16 paid users/);
 const simple={...sample,years:1,setup:0,extras:0,support:0,licence:10,build:120};
 assert.match(compareCosts(simple).seats,/match at 1 paid user\. Building costs less from 2/);
 assert.match(compareCosts({...simple,build:119}).seats,/one paid user/);
 assert.match(compareCosts({...simple,licence:0}).seats,/no effect/);
 assert.match(compareCosts({...simple,build:1200000}).seats,/never cheaper/);
 assert.match(compareCosts({...simple,build:1199999}).seats,/from 10,000/);
});
test('licences scale with users while support remains fixed',()=>{
 const result=compareCosts(sample);
 assert.equal(result.buy,37500);
 assert.equal(result.bespoke,30600);
 assert.equal(result.summary,'£6,900 less to build');
 assert.match(result.crossover,/month 26,/);
 assert.equal(compareCosts({...sample,users:10}).summary,'£9,300 less to buy');
});
test('time horizon, reversed savings, equal and zero cost cases',()=>{
 assert.match(compareCosts({...sample,years:2}).crossover,/not recovered/);
 assert.match(compareCosts({...sample,setup:19500,support:1500}).crossover,/month 3, buying/);
 const zero={...sample,licence:0,extras:0,support:0,setup:0,build:0};
 assert.equal(compareCosts(zero).summary,'Both cost the same');
 assert.match(compareCosts({...zero,build:100}).crossover,/stays cheaper/);
 assert.match(compareCosts({...zero,extras:10}).crossover,/Setup costs match/);
 assert.equal(compareCosts({...zero,build:360,extras:10}).buy,360);
 assert.equal(compareCosts({...zero,build:360,extras:10}).summary,'Both cost the same');
});
