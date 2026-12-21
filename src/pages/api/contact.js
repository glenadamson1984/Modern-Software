import {notification} from '../../lib/inbox.mjs';
import {processEnquiry} from '../../lib/contact.mjs';
import {leadStoreConfigured,saveWebsiteLead,markLeadNotification} from '../../lib/lead-store.mjs';
export const prerender=false;
export const POST=async ({request})=>{
 const json=request.headers.get('content-type')?.includes('application/json');const origin=request.headers.get('origin');
 if(origin&&origin!==new URL(request.url).origin&&!['https://modern-software.co.uk','https://www.modern-software.co.uk'].includes(origin))return Response.json({message:'Please send your enquiry from the website.'},{status:403});
 let body;try{const text=await request.text();if(text.length>20000)return Response.json({message:'Your enquiry is too large.'},{status:413});body=json?JSON.parse(text):Object.fromEntries(new URLSearchParams(text));}catch{return Response.json({message:'Please check your enquiry details.'},{status:400});}
 const key=process.env.SENDGRID_API_KEY||import.meta.env.SENDGRID_API_KEY;
 const stored=leadStoreConfigured();
 const result=await processEnquiry(body,{configured:!!key||stored,save:stored?saveWebsiteLead:undefined,markNotification:stored?markLeadNotification:undefined,send:async (data,leadId)=>{if(!key)throw new Error('Email notifications unavailable');const {default:mail}=await import('@sendgrid/mail');mail.setApiKey(key);await mail.send(notification(data,leadId));}});
 if(result.status===200&&body?.product){
   const updates=body.intent==='updates';
   const message=updates?'Thank you. We received your email updates request.':'Thank you. We received your message.';
   if(json)return Response.json({message},{headers:{'Cache-Control':'no-store'}});
   return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Thank you</title><meta name="robots" content="noindex"><h1>'+message+'</h1><a href="/enquiries/'+body.product+'">Return to the form</a></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
 }
 if(json)return Response.json({message:result.message},{status:result.status,headers:{'Cache-Control':'no-store'}});
 if(result.status===200)return new Response(null,{status:303,headers:{Location:'/thank-you','Cache-Control':'no-store'}});
 return new Response(`<!doctype html><html lang="en-GB"><title>Enquiry | Modern Software</title><meta name="robots" content="noindex"><h1>We couldn’t send your enquiry</h1><p>${result.message}</p><p><a href="/contact">Return to the form</a> or <a href="mailto:info@modern-software.co.uk">email us</a>.</p></html>`,{status:result.status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
};
export const ALL=()=>Response.json({message:'Method not allowed'},{status:405,headers:{Allow:'POST'}});
