const bespoke='Bespoke software';
const website='Websites & digital platforms';
export const examples = new Map([
  ['jobs',[bespoke,'Modern Jobs','a job management system',['Itemised quotes','Job scheduling','Engineer assignments','Completion records'],'How does a job get from the first call to sign-off today?']],
  ['driver',['Web & mobile applications','Round','a delivery app',['Driver routes','Offline updates','Missed deliveries','Dispatch dashboard'],'Where do drivers lose time or need to work without signal?']],
  ['salon',[website,'Rowan & Rose','a booking website',['Service menu','Staff availability','Online booking','Rescheduling'],'What do customers book, and how do you manage your diary today?']],
  ['pizza',[website,'Slice 49','an ordering website',['Online menu','Delivery areas','Collection slots','Order tracking'],'What do you sell and how do you handle orders today?']],
  ['crm',[bespoke,'Northline','a sales CRM',['Customer records','Follow-up reminders','Deal stages','Sales reporting'],'Where are enquiries coming from, and what gets missed today?']],
  ['forecast',[bespoke,'Mill Yard','a finance dashboard',['Budget comparisons','Cash flow forecasts','Scenario planning','Spreadsheet imports'],'Which reports do you need, and where do the figures come from?']]
]);

export function demoBrief(id,service,selected=[]){
  const entry=examples.get(id);
  if(!entry||entry[0]!==service)return null;
  const [,name,product,options,prompt]=entry;
  const choices=options.filter(label=>selected.includes(label));
  const intro='I tried the '+name+' demo and would like to discuss '+product+'.';
  return {name,options,prompt,draft:choices.length?intro+' My priorities are '+choices.map(s=>s.toLowerCase()).join(', ')+'.':intro};
}
