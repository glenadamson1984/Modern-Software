import test from 'node:test';
import assert from 'node:assert/strict';
import {sendEnquiry} from '../src/lib/enquiry-client.mjs';
test('Only confirmed submissions are treated as successful',async()=>{
 const reply=(status,message)=>async()=>Response.json({message},{status});
 assert.deepEqual(await sendEnquiry('{}',reply(200,'Received')),{ok:true,message:'Received'});
 assert.deepEqual(await sendEnquiry('{}',reply(400,'Check details')),{ok:false,message:'Check details'});
 for(const mock of [reply(200,''),async()=>new Response('<html>'),async()=>{throw Error('internal')} ]){
   const result=await sendEnquiry('{}',mock);
   assert.equal(result.ok,false);
   assert.match(result.message,/Delivery could not be confirmed/);
 }
});
test('Slow submissions stop waiting without an automatic retry',async()=>{
 let attempts=0;
 const slow=(_,options)=>new Promise((resolve,reject)=>{
   attempts++;
   options.signal.addEventListener('abort',()=>reject(options.signal.reason));
 });
 assert.equal((await sendEnquiry('{}',slow,5)).ok,false);
 assert.equal(attempts,1);
});
