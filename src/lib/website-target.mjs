// Deduct fixed costs once, then round down to avoid overspending by a penny per lead.
export function leadCeiling(leads,win,contribution,spend){
  if(![leads,win,contribution,spend].every(n=>Number.isSafeInteger(n)&&n>=0)||!leads||win>100)return null;
  const customers=Math.floor(leads*win/100);
  const balance=customers*contribution-spend;
  return {customers,balance,pence:Math.floor(Math.max(0,balance)*100/leads)};
}

// Hold monthly traffic constant and use the planned close rate, even if last month had no wins.
export function trafficGap(visits,leads,annualEnquiries){
  if(annualEnquiries===null)return null;
  const required=Math.ceil(annualEnquiries/12);
  const extra=Math.max(0,required-leads);
  const shortfall=Math.max(0,required-visits);
  return {required,extra,shortfall,percent:visits?Math.ceil(required*10000/visits)/100:null};
}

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
