// The supplier rounds each renewed monthly seat price to the nearest penny.
export function renewalScenario({users,licence,setup,extras,build,support,years},rise){
 const fixed=setup+extras*12*years;
 const budget=(build+support*12*years-fixed)*100;
 const total=initial=>{
   let price=initial,sum=0;
   for(let year=0;year<years;year++){
     sum+=price*users*12;
     price=Math.round(price*(100+rise)/100);
   }
   return sum;
 };
 // Find the largest starting price in pennies that stays within the build budget.
 let low=0,high=Math.floor(budget/(12*years*users));
 while(low<=high){
   const mid=Math.floor((low+high)/2);
   if(total(mid)<=budget)low=mid+1;
   else high=mid-1;
 }
 return {maximum:high<0?null:high/100,cost:fixed+total(licence*100)/100};
}

const gbp=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0});
export function yearlyCosts(inputs){
 return Array.from({length:inputs.years},(_,index)=>{
   const years=index+1;
   const {buy,bespoke}=compareCosts({...inputs,years});
   return {years,buy,bespoke,difference:buy-bespoke};
 });
}

export function compareCosts({users,licence,setup,extras,build,support,years}){
 const months=12*years;
 const monthly=users*licence+extras;
 const buy=setup+monthly*months;
 const bespoke=build+support*months;
 const difference=buy-bespoke;
 const summary=difference===0?'Both cost the same':gbp.format(Math.abs(difference))+' less to '+(difference>0?'build':'buy');
 const gap=build-setup, saving=monthly-support;
 let crossover='The same option stays cheaper at every month end.';
 if(!gap&&!saving)crossover='Both options cost the same every month.';
 else if(!gap)crossover='Setup costs match. Monthly costs decide the difference from month one.';
 else if(gap*saving>0){
  const month=Math.ceil(gap/saving);
  crossover=month>months?'The higher upfront cost is not recovered within this period.':
    'By month '+month+', '+(gap>0?'building':'buying')+' costs the same or less overall.';
 }
 const perSeat=months*licence;
 const gapBeforeSeats=bespoke-setup-extras*months;
 let seats='With no per-user fee, team size has no effect on cost.';
 if(perSeat){
  const first=Math.floor(gapBeforeSeats/perSeat)+1;
  if(first<=1)seats='Building costs less even with one paid user.';
  else if(first>10000)seats='Building is never cheaper within the range of 1 to 10,000 users.';
  else {
   const equal=gapBeforeSeats%perSeat===0;
   seats=(equal?'Costs match at '+(first-1)+' paid user'+(first===2?'':'s')+'. ':'')+
    'Building costs less from '+first.toLocaleString('en-GB')+' paid users over this period.';
  }
 }
 return {buy,bespoke,summary,crossover,seats};
}
