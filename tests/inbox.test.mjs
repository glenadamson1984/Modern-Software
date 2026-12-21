import {test} from 'node:test';
import assert from 'node:assert/strict';
import {notification,sites,consentText} from '../src/lib/inbox.mjs';
import {validateEnquiry,processEnquiry} from '../src/lib/contact.mjs';
const email='test@example.com';
const base={name:'Test',email,message:'This is a simulated message only.',to:'other@example.com'};
test('all notifications go to the business inbox with reply-to and a server-controlled subject',()=>{
 const project=notification(validateEnquiry(base).data);
 assert.equal(project.to,'info@modern-software.co.uk');
 for(const [product,site] of Object.entries(sites)){
  const {data}=validateEnquiry({...base,product,intent:'contact',consent:'yes',source:'other'});
  const mail=notification(data,'test-only');
  assert.equal(mail.to,project.to);assert.equal(mail.replyTo,email);
  assert.equal(data.source,site.name);assert.equal(data.intent,'contact');
  assert.equal(mail.subject,site.name+' — New enquiry');
 }
});
test('requests for updates require explicit consent for one allowed brand',async()=>{
 for(const [product,site] of Object.entries(sites)){
  const request={product,intent:'updates',email,consent:'yes'};
  if(!site.topic){assert.ok(validateEnquiry(request).error);continue;}
  for(const bad of [{consent:''},{consent:false},{email:'bad'},{website:'spam'},{product:'constructor'},{intent:'send'}])assert.ok(validateEnquiry({...request,...bad}).error);
  let saved,mail;
  const response=await processEnquiry(request,{save:async data=>{saved=data;return 'one'},send:async data=>{mail=notification(data)}});
  assert.equal(response.status,200);assert.equal(saved.message,consentText(site));assert.equal(saved.intent,'updates');
  assert.equal(mail.subject,site.name+' — Email updates request');
 }
});
