import test from 'node:test';
import assert from 'node:assert/strict';
import {campaignFrom,campaignLabel} from '../src/lib/campaign.mjs';
import {validateEnquiry} from '../src/lib/contact.mjs';

test('Only unambiguous campaign labels are carried through',()=>{
 assert.deepEqual(campaignFrom('?utm_source=search&utm_medium=cpc&utm_campaign=Web+Design-1&gclid=ignored&name=ignored'),{source:'search',medium:'cpc',campaign:'Web Design-1'});
 assert.deepEqual(campaignFrom('utm_source=first&utm_source=second&utm_medium=user%40example.invalid'),{});
 for(const raw of ['https://example.invalid','person@example.invalid','1234 567 890','a'.repeat(121),'a\nb'])assert.equal(campaignLabel(raw),'');
});
test('Direct submissions discard malformed attribution without losing the enquiry',()=>{
 const {data}=validateEnquiry({name:'Demo',email:'demo@example.invalid',message:'Test the fictional enquiry process.',medium:'cpc',campaign:'demo@example.invalid',source:'01234-567890'});
 assert.equal(data.source,'');
 assert.equal(data.campaign,'');
 assert.equal(data.medium,'cpc');
});
