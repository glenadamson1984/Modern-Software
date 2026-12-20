import test from 'node:test';
import assert from 'node:assert/strict';
import {platform} from '../src/lib/platform.mjs';
import {estimate} from '../src/lib/estimate.mjs';
test('project finder preserves chosen features across all 24 starting points',()=>{
 for(const [task,feature] of Object.entries({find:null,book:'booking',account:'login',workflow:null})){
  for(const environment of ['online','offline','device'])for(const connect of [false,true]){
   const result=platform(task,environment,connect);
   const plan=estimate(new URLSearchParams(result.query));
   assert.equal(plan.type,environment==='online'?feature==='login'||task==='workflow'?'web':'site':'app');
   assert.deepEqual(plan.features,[feature,connect?'sync':null].filter(Boolean));
   assert.ok(result.reason.length>50);
  }
 }
});
