export function priceJob(hours,rate,materials){
  if(![hours,rate,materials].every(Number.isFinite)||hours<0.25||hours>80||hours*4%1||rate<1||rate>1000||materials<0||materials>100000) return null;
  const labour=Math.round(hours*Math.round(rate*100));
  const parts=Math.round(materials*100);
  return {labour,parts,total:labour+parts};
}

export function money(pence){
  return (pence/100).toLocaleString('en-GB',{style:'currency',currency:'GBP'});
}
