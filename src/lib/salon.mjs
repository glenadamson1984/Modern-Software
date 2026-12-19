export const treatments=[
  {title:'Cut & finish',minutes:60,price:48},
  {title:'Wash & blow-dry',minutes:30,price:28},
  {title:'Occasion styling',minutes:90,price:65}
];
export const stylists=['Orla','Niamh','Maeve'];
export const days=['Tuesday','Wednesday','Thursday','Friday','Saturday'];
export function clock(mins){
  return String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');
}
export function slots(day,stylist,service){
  const duration=treatments[service].minutes;
  const end=day===4?900:1020;
  const busy=[[750,810],[540+30*((day+stylist)%5),630+30*((day+stylist)%5)]];
  if(day===4 && stylist===1) return [];
  if(stylist===2) busy.push([840,930]);
  const times=[];
  for(let t=540;t+duration<=end;t+=30){
    if(!busy.some(([start,stop])=>t<stop && t+duration>start)) times.push(t);
  }
  return times;
}
