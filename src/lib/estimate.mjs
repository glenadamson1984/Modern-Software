export const projects = {
  site: { name: 'Business website', service: 'Websites & digital platforms', days: [3, 6], scope: 'Up to five pages, enquiry form and mobile layout. You supply text and images.' },
  web: { name: 'Web application', service: 'Bespoke software', days: [10, 18], scope: 'One browser-based workflow with a database, list, detail and editing screens.' },
  app: { name: 'iPhone & Android app', service: 'Web & mobile applications', days: [15, 26], scope: 'One React Native app with a shared codebase, a core user journey and basic data storage.' }
};
export const options = {
  login: ['Customer accounts', 2, 4],
  booking: ['Appointment booking', 3, 6],
  payment: ['Online payments', 2, 5],
  admin: ['Staff dashboard', 4, 8],
  sync: ['Connect an existing system', 3, 7]
};

export function budgetCheck(plan,limit){
  const low=plan.low*plan.rate;
  const high=plan.high*plan.rate;
  const cash=value=>'£'+value.toLocaleString('en-GB');
  if(limit<low)return 'Even the low estimate exceeds your budget by '+cash(low-limit)+'.';
  if(limit<high)return 'Your budget falls within the range. The high estimate is '+cash(high-limit)+' over budget.';
  if(limit===high)return 'The high estimate matches your budget exactly.';
  return 'The high estimate leaves '+cash(limit-high)+' in your budget.';
}

export function smallerPlan(plan,feature){
  const params=new URLSearchParams(plan.query);
  params.delete(feature);
  return estimate(params);
}

export function estimate(params) {
  const type = Object.hasOwn(projects, params.get('type')) ? params.get('type') : 'site';
  const project = projects[type];
  const value = Number(params.get('rate'));
  const rate = Number.isInteger(value) && value >= 100 && value <= 2000 ? value : 450;
  const features = Object.keys(options).filter(key => params.has(key));
  const [low, high] = project.days.map((base, i) =>
    features.reduce((days, key) => days + options[key][i + 1], base));
  const pounds = n => '£' + n.toLocaleString('en-GB');
  const total = pounds(rate * low) + ' – ' + pounds(rate * high);
  const query = new URLSearchParams({type, rate: String(rate)});
  for (const key of features) query.set(key, '1');
  const scope = [project.name, ...features.map(key => options[key][0])].join(', ');
  const brief = 'I’d like to discuss this project with Glen.\n\n' + scope +
    '\nPlanning estimate of ' + total + ' at ' + pounds(rate) + ' per day.\n\nMy main goal is ';
  return {type, rate, features, project, low, high, total, query, brief};
}
