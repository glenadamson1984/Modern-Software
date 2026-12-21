import test from 'node:test';
import assert from 'node:assert/strict';
import {marginCheck,quote,quoteFlexibility} from '../src/lib/quote.mjs';
test('discount and cost overrun are alternative ways to use the same margin',()=>{
 assert.deepEqual(quoteFlexibility(18450,'100','30'),{discount:4164,overrun:2915});
 assert.deepEqual(quoteFlexibility(14286,'100','30'),{discount:0,overrun:0});
 assert.deepEqual(quoteFlexibility(13000,'100','30'),{discount:0,overrun:0});
 assert.equal(marginCheck(18450,'129.16','30').gap,2);
 assert.equal(quoteFlexibility(10001,'0','99.99').overrun,1);
});
test('target is a share of sales before VAT, rounded up to a penny',()=>{
 const q=quote([{quantity:'1',rate:'130'}],'20');
 assert.deepEqual(marginCheck(q.subtotal,'100','30'),{profit:3000,percent:3000*100/13000,markup:30,minimum:14286,gap:1286});
 assert.equal(marginCheck(14285,'100','30').gap,1);
 assert.equal(marginCheck(14286,'100','30').gap,0);
});
test('loss, zero revenue, break-even and invalid targets',()=>{
 assert.equal(marginCheck(500,'7','0').profit,-200);
 assert.equal(marginCheck(500,'7','0').markup,-20000/700);
 assert.equal(marginCheck(500,'0','0').markup,null);
 assert.equal(marginCheck(0,'7','30').percent,null);
 assert.equal(marginCheck(700,'7','0').gap,0);
 for(const target of ['','100','-1','0.001'])assert.throws(()=>marginCheck(100,'1',target));
});
