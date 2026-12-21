const bespoke='Bespoke software';
const website='Websites & digital platforms';
export const examples = new Map([
  ['prospecting',[bespoke,'Scout','a prospecting tool',['Town and sector filters','Website review notes','Shared shortlists','Follow-up planning'],'Which businesses are you looking for and how do you decide who to follow up with?']],
  ['jobs',[bespoke,'Modern Jobs','a job management system',['Itemised quotes','Job scheduling','Engineer assignments','Completion records'],'How does a job get from the first call to sign-off today?']],
  ['driver',['Web & mobile applications','Round','a delivery app',['Driver routes','Offline updates','Missed deliveries','Dispatch dashboard'],'Where do drivers lose time or need to work without signal?']],
  ['salon',[website,'Rowan & Rose','a booking website',['Service menu','Staff availability','Online booking','Rescheduling'],'What do customers book, and how do you manage your diary today?']],
  ['pizza',[website,'Slice 49','an ordering website',['Online menu','Delivery areas','Collection slots','Order tracking'],'What do you sell and how do you handle orders today?']],
  ['crm',[bespoke,'Northline','a sales CRM',['Customer records','Follow-up reminders','Deal stages','Sales reporting'],'Where are enquiries coming from, and what gets missed today?']],
  ['forecast',[bespoke,'Mill Yard','a finance dashboard',['Budget comparisons','Cash flow forecasts','Scenario planning','Spreadsheet imports'],'Which reports do you need, and where do the figures come from?']]
]);

const apps='Web & mobile applications';
export const products=new Map([
  ['golf',[apps,'My Irish Golf Trip','a group cost calculator',['Shared costs','Group size comparisons','Currency conversion','Printable plans','Supplier enquiries','Schedules without prices','Seasonal price comparisons'],'Which costs stay fixed when the group changes, and who needs to see the prices?']],
  ['practice',[apps,'Eleven Practice','an interactive learning platform',['Practice questions','Hints for specific mistakes','Targeted retries','Printable worksheets'],'What should learners be able to practise, and where do they get stuck?']],
  ['journeys',[apps,'Ireland by Invitation','a travel planning app',['Editable itineraries','Hotel quote comparisons','Driver enquiries','Private budget estimates','Calendar downloads','Household cost splitting'],'Which parts of a trip do your customers need to change or share?']]
]);

export function demoBrief(id,service,selected=[]){
  const entry=examples.get(id)??products.get(id);
  if(!entry||entry[0]!==service)return null;
  const [,name,product,options,prompt]=entry;
  const choices=options.filter(label=>selected.includes(label));
  const intro=products.has(id)?'I’d like to discuss '+product+' inspired by '+name+'.':'I tried the '+name+' demo and would like to discuss '+product+'.';
  return {name,options,prompt,draft:choices.length?intro+' My priorities are '+choices.map(s=>s.toLowerCase()).join(', ')+'.':intro};
}
