const gbp=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0});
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
 return {buy,bespoke,summary,crossover};
}
