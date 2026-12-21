import test from 'node:test';
import assert from 'node:assert/strict';
import {quote,money,paymentSplit} from '../src/lib/quote.mjs';
test('deposit rounds once and leaves the exact balance including any VAT',()=>{
 assert.deepEqual(paymentSplit(18450,'25'),{deposit:4613,balance:13837});
 const {total}=quote([{quantity:1,rate:'184.50'}],'10');
 assert.deepEqual(paymentSplit(total,'50'),{deposit:10148,balance:10147});
 for(const percent of ['0','1.25','33.33','100']){
   const large=199977980002;
   const {deposit,balance}=paymentSplit(large,percent);
   assert.equal(deposit+balance,large);
   assert.equal(deposit,Number((BigInt(large)*BigInt(Math.round(Number(percent)*100))+5000n)/10000n));
 }
 for(const bad of ['-1','100.01','1.234','e'])assert.throws(()=>paymentSplit(100,bad));
});
test('Trades quotes round each line to pence before applying an optional percentage',()=>{
 const lines=[{quantity:'3.5',rate:'42'},{quantity:'2',rate:'18.75'}];
 assert.equal(money(quote(lines).total),'£184.50');
 assert.equal(money(quote(lines,'10').total),'£202.95');
 assert.equal(quote([{quantity:'0.5',rate:'0.01'}]).total,1);
 for(const invalid of ['0','-1','0.001','Infinity','', '10000'])assert.throws(()=>quote([{quantity:invalid,rate:'1'}]));
 assert.throws(()=>quote(lines,'101'));
});
