import test from 'node:test';
import assert from 'node:assert/strict';
import {marginCheck,quote} from '../src/lib/quote.mjs';
test('target is a share of sales before VAT, rounded up to a penny',()=>{
 const q=quote([{quantity:'1',rate:'130'}],'20');
 assert.deepEqual(marginCheck(q.subtotal,'100','30'),{profit:3000,percent:3000*100/13000,minimum:14286,gap:1286});
 assert.equal(marginCheck(14285,'100','30').gap,1);
 assert.equal(marginCheck(14286,'100','30').gap,0);
});
test('loss, zero revenue, break-even and invalid targets',()=>{
 assert.equal(marginCheck(500,'7','0').profit,-200);
 assert.equal(marginCheck(0,'7','30').percent,null);
 assert.equal(marginCheck(700,'7','0').gap,0);
 for(const target of ['','100','-1','0.001'])assert.throws(()=>marginCheck(100,'1',target));
});
