import test from 'node:test';
import assert from 'node:assert/strict';
import {startRoute,record,toggle,summary} from '../src/lib/route.mjs';
test('Driver queues failed attempts and retries until the office catches up',()=>{
 let state=record(startRoute(),1,'Shop closed');
 assert.equal(summary(state,true)[1],'To visit');
 assert.equal(summary(state)[1],'Retry · Shop closed');
 state=toggle(state);
 assert.deepEqual(summary(state,true),summary(state));
 state=record(toggle(state),1,'Handed over');
 assert.equal(summary(state,true)[1],'Retry · Shop closed');
 assert.equal(summary(state)[1],'Delivered');
 assert.throws(()=>record(state,1,'Handed over'));
 state=record(toggle(state),0,'Handed over');
 assert.equal(state.synced,3);
 assert.deepEqual(summary(state,true),['Delivered','Delivered','To visit']);
 assert.throws(()=>record(state,3,'Handed over'));
 assert.equal(startRoute().events.length,0);
});
