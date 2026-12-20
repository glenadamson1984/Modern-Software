// Whole pounds and whole percentage points. Round up at every funnel stage.
export function websiteTarget({build,monthly,contribution,win,contact}){
  const spend=build+12*monthly;
  if(!spend)return {spend,customers:0,enquiries:0,visits:0};
  const customers=contribution>0?Math.ceil(spend/contribution):null;
  const enquiries=customers&&win>0?Math.ceil(customers*100/win):null;
  const visits=enquiries&&contact>0?Math.ceil(enquiries*100/contact):null;
  return {spend,customers,enquiries,visits};
}
// Each visit contributes at most one enquiry and one new customer.
export function compareMonth(visits,enquiries,wins,yearlyTarget){
  if(![visits,enquiries,wins].every(n=>Number.isSafeInteger(n)&&n>=0)||wins>enquiries||enquiries>visits)return null;
  return {
    contactRate:visits?100*enquiries/visits:null,
    closeRate:enquiries?100*wins/enquiries:null,
    remaining:yearlyTarget===null?null:Math.max(0,yearlyTarget-12*wins),
    next:!visits?'reach':!enquiries?'page':!wins?'followup':'review'
  };
}
