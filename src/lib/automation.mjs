// Staff capacity and avoidable spending are two views of the same hours.
export function cashImpact({hours,weeks,hourly,percent,setup,monthly},share){
  const cost=Math.round(setup*100)+12*Math.round(monthly*100);
  const units=hours*4*weeks*percent;
  const value=units*Math.round(hourly*100);
  const threshold=!cost?0:value<cost*400?null:Math.ceil(cost*40000/value);
  const avoided=Math.round(value*share/40000);
  return {threshold,avoided:avoided/100,net:(avoided-cost)/100,capacity:units*(100-share)/40000};
}

// Tenths of a minute per case and costs in pence avoid rounding a whole-case threshold up twice.
export function caseThreshold({weeks,hourly,setup,monthly},before,after){
  const cost=Math.round(setup*100)+12*Math.round(monthly*100);
  const value=(Math.round(before*10)-Math.round(after*10))*weeks*Math.round(hourly*100);
  if(value<0)return null;
  if(!cost)return 0;
  return value===0?null:Math.ceil(cost*600/value);
}

// How many additional manual corrections can the weekly time saving absorb?
export function correctionLimit({weeks,hourly,setup,monthly},count,before,after,extra){
  const saved=count*(Math.round(before*10)-Math.round(after*10));
  const rate=weeks*Math.round(hourly*100);
  const cost=Math.round(setup*100)+12*Math.round(monthly*100);
  if(!rate)return cost?null:count;
  const spare=saved-Math.ceil(cost*600/rate);
  if(spare<0)return null;
  return Math.min(count,Math.floor(spare/Math.round(extra*10)));
}

// Measure the same mix of cases before and after a trial, including rework.
export function trialResult({weeks,hourly,setup,monthly},count,before,after){
  const minutes=count*(Math.round(before*10)-Math.round(after*10))/10;
  const first=minutes*weeks*hourly/60-setup-12*monthly;
  return {minutes,first:Math.round(first*100)/100};
}

export const fields = [
  ['hours','Team hours per week on this task',10,0,10000,0.25],
  ['weeks','Working weeks per year',48,1,52,1],
  ['hourly','Cost per staff hour (£)',25,0,1000,0.01],
  ['percent','Time you could remove (%)',60,0,100,1],
  ['setup','One-off setup cost (£)',3000,0,10000000,0.01],
  ['monthly','Monthly running costs (£)',50,0,1000000,0.01]
];

// Quarter hours and pence keep exact break-even cases stable at the boundary.
export function pilot({hours,weeks,hourly,percent,setup,monthly}){
  const cost=Math.round(setup*100)+12*Math.round(monthly*100);
  const units=hours*4*weeks*Math.round(hourly*100);
  const minimum=cost===0?0:units===0?null:Math.ceil(cost*400/units);
  const target=minimum!==null&&minimum<=100?minimum:null;
  const half=percent/2;
  return {
    target,
    weekly:target===null?null:hours*target/100,
    half,
    halfValue:(units*half/400-cost)/100
  };
}

// Return the most a team could spend up front, rounded down to whole pounds.
export function setupLimits({hours,weeks,hourly,percent,monthly}) {
  const net = hours*4*weeks*Math.round(hourly*100)*percent - 400*12*Math.round(monthly*100);
  return [6,12,24].map(months=>({
    months, limit:net<0?null:Math.floor(net*months/480000)
  }));
}

export function savings(params) {
  const inputs={};
  const query=new URLSearchParams();
  for(const [key,,fallback,min,max,step] of fields){
    const raw=params.get(key);
    const value=Number(raw);
    const units=value/step;
    const valid=raw?.trim() && Number.isFinite(value) && value>=min && value<=max &&
      Math.abs(units-Math.round(units))<0.000001;
    inputs[key]=valid?value:fallback;
    query.set(key,String(inputs[key]));
  }
  const {hours,weeks,hourly,percent,setup,monthly}=inputs;
  const saved=hours*weeks*percent/100;
  const gross=saved*hourly;
  const annual=gross-monthly*12;
  const first=annual-setup;
  const months=annual>0?12*setup/annual:null;
  const amount=n=>n.toLocaleString('en-GB',{maximumFractionDigits:2});
  const pounds=n=>n.toLocaleString('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:2,minimumFractionDigits:0});
  const summary=[
    'Team time of '+hours+' hours a week over '+weeks+' weeks at '+pounds(hourly)+'/hour.',
    'Removing '+percent+'% would free '+amount(saved)+' hours a year, valued at '+pounds(gross)+'.',
    'Setup '+pounds(setup)+' plus '+pounds(monthly)+'/month.',
    'Estimated first-year value after costs '+pounds(first)+'.'
  ].join(' ');
  return {inputs,query,saved,gross,annual,first,months,summary,amount,pounds};
}
