import test from 'node:test';
import assert from 'node:assert/strict';
import {order,zones,stages,money} from '../src/lib/pizza.mjs';
test('Pizza basket checks each delivery minimum before fees and permits collection',()=>{
 const [near,far,out,collect]=zones;
 assert.equal(order([0,0,0,0],collect).ready,false);
 assert.equal(order([0,0,1,0],near).missing,50);
 assert.equal(order([0,0,1,1],far).ready,false);
 assert.deepEqual(order([1,0,0,1],far),{ready:true,subtotal:1600,missing:0,fee:350,total:1950});
 assert.equal(order([9,0,0,0],out).ready,false);
 assert.equal(money(order([0,0,0,1],collect).total),'£4.50');
 assert.equal(stages(collect).at(-1),'Collected');
 assert.equal(stages(near).at(-1),'Delivered');
});
