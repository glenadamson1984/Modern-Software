// Whole pounds and whole percentage points. Round up at every funnel stage.
export function websiteTarget({build,monthly,contribution,win,contact}){
  const spend=build+12*monthly;
  if(!spend)return {spend,customers:0,enquiries:0,visits:0};
  const customers=contribution>0?Math.ceil(spend/contribution):null;
  const enquiries=customers&&win>0?Math.ceil(customers*100/win):null;
  const visits=enquiries&&contact>0?Math.ceil(enquiries*100/contact):null;
  return {spend,customers,enquiries,visits};
}
