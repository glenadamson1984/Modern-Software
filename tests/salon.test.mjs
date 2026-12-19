import test from 'node:test';
import assert from 'node:assert/strict';
import {slots,clock,days,stylists,treatments} from '../src/lib/salon.mjs';
test('salon appointments fit the entire treatment around breaks, shifts and existing visits',()=>{
  assert.equal(clock(570),'09:30');
  assert.deepEqual(slots(4,1,0),[]);
  assert.ok(slots(0,0,1).includes(720));
  assert.ok(!slots(0,0,0).includes(720));
  for(const d of days.keys())for(const s of stylists.keys())for(const k of treatments.keys()){
    for(const t of slots(d,s,k)){
      const end=t+treatments[k].minutes;
      assert.ok(t>=540 && end<=(d===4?900:1020));
      assert.ok(end<=750||t>=810);
      if(s===2)assert.ok(end<=840||t>=930);
    }
  }
});
