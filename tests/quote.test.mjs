import test from 'node:test';
import assert from 'node:assert/strict';
import {quote,money} from '../src/lib/quote.mjs';
test('Trades quotes round each line to pence before applying an optional percentage',()=>{
 const lines=[{quantity:'3.5',rate:'42'},{quantity:'2',rate:'18.75'}];
 assert.equal(money(quote(lines).total),'£184.50');
 assert.equal(money(quote(lines,'10').total),'£202.95');
 assert.equal(quote([{quantity:'0.5',rate:'0.01'}]).total,1);
 for(const invalid of ['0','-1','0.001','Infinity','', '10000'])assert.throws(()=>quote([{quantity:invalid,rate:'1'}]));
 assert.throws(()=>quote(lines,'101'));
});
