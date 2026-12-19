export const stages = ['Enquiry','Qualified','Proposal','Won','Lost'];
export const tasks = ['Discovery call','Site visit','Review quote','Confirm start date'];
export const days = ['Yesterday','Today','Tomorrow','In 3 days','Next week'];
export const closed = d => ['Won','Lost'].includes(d.stage);
export const due = d => !closed(d) && d.day <= 1;
export const pounds = value => '£'+value.toLocaleString('en-GB');

export function sampleDeals(){
  return [
    ['Bann Joinery','Orla','Workshop extraction',8400,2,2,0],
    ['Quay Print','Conor','Lighting survey',1900,0,0,1],
    ['Linen Mill','Niamh','Plant room upgrade',14500,1,1,3],
    ['Elm Studio','Tom','Office ventilation',3200,2,3,2],
    ['East Yard','Freya','Annual servicing',4600,3,2,1]
  ].map(([name,contact,project,value,stage,task,day])=>({
    name,contact,project,value,stage:stages[stage],task:tasks[task],day,
    history:['Sample enquiry added · '+project]
  }));
}
export function stats(deals){
  const sum = list => list.reduce((s,d)=>s+d.value,0);
  return {open:sum(deals.filter(d=>!closed(d))),won:sum(deals.filter(d=>d.stage==='Won')),due:deals.filter(due).length};
}
export function updateDeal(deal,{stage,value,task,day},complete=false){
  if (!stages.includes(stage) || !Number.isInteger(value) || value<1 || value>999999 ||
      !tasks.includes(task) || !Number.isInteger(day) || day<0 || day>=days.length)
    throw new Error('Check the deal details.');
  const next={...deal,stage,value,task,day};
  const changes=[];
  if(complete && !closed(deal))changes.push('Completed '+deal.task.toLowerCase());
  if(stage!==deal.stage)changes.push(deal.stage+' → '+stage);
  if(value!==deal.value)changes.push(pounds(value));
  if(!closed(next) && (complete || closed(deal) || task!==deal.task || day!==deal.day))
    changes.push(task+' · '+days[day]);
  if(changes.length)next.history=[changes.join(' / '),...deal.history];
  return next;
}
