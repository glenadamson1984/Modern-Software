import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate,smallerPlan,budgetCheck} from '../src/lib/estimate.mjs';
test('Compare a smaller first release without changing the original estimate',()=>{
 const full=estimate(new URLSearchParams('type=site&booking=1&rate=450'));
 const basic=smallerPlan(full,'booking');
 assert.equal(full.total,'£2,700 – £5,400');
 assert.equal(basic.total,'£1,350 – £2,700');
 assert.match(budgetCheck(full,4000),/£1,400 over/);
 assert.match(budgetCheck(basic,4000),/£1,300 in/);
 assert.match(budgetCheck(basic,2700),/exactly/);
 assert.match(budgetCheck(basic,350),/£1,000/);
 assert.deepEqual(full.features,['booking']);
 assert.equal(basic.query.has('booking'),false);
});
