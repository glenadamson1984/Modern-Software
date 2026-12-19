export const drops=['Linen House','Orchard Yard','Canal Stores'];
export const outcomes=['Handed over','Shop closed','Access blocked'];
export function startRoute(){
  return {online:false,events:[],synced:0};
}
export function record(state,stop,reason){
  if(!Number.isInteger(stop)||!drops[stop]||!outcomes.includes(reason))throw new Error('Choose a valid stop and outcome');
  if(state.events.some(e=>e.stop===stop&&e.reason===outcomes[0]))throw new Error('Already delivered');
  const events=[...state.events,{stop,reason}];
  return {...state,events,synced:state.online?events.length:state.synced};
}
export function toggle(state){
  return {...state,online:!state.online,synced:state.events.length};
}
export function summary(state,office=false){
  const events=state.events.slice(0,office?state.synced:state.events.length);
  return drops.map((_,i)=>{
    const latest=events.findLast(e=>e.stop===i);
    return latest ? latest.reason===outcomes[0]?'Delivered':'Retry · '+latest.reason : 'To visit';
  });
}
