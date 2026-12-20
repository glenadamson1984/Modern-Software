import test from 'node:test';
import assert from 'node:assert/strict';
import {compareCosts} from '../src/lib/ownership.mjs';
const sample={users:20,licence:45,setup:1500,extras:100,build:18000,support:350,years:3};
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
