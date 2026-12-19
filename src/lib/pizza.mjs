export const menu = [
  {name:'The Orchard', toppings:'Roast apple, smoked cheddar, rosemary', price:1150},
  {name:'Hot honey', toppings:'Pepperoni, chilli, honey, mozzarella', price:1250},
  {name:'Garden red', toppings:'Plum tomato, basil, mozzarella', price:950},
  {name:'Garlic flatbread', toppings:'Garlic butter, parsley, sea salt', price:450}
];
export const zones = [
  {name:'Portadown', fee:200, min:1000, minutes:30},
  {name:'Craigavon', fee:350, min:1500, minutes:45},
  {name:'Outside delivery area', unavailable:true},
  {name:'Collect in Portadown', fee:0, min:0, minutes:20, collect:true}
];
export const money = pence => '£'+(pence/100).toFixed(2);
export function order(counts,zone){
  const subtotal = menu.reduce((sum,item,i)=>sum+counts[i]*item.price,0);
  const missing = Math.max(0,(zone.min||0)-subtotal);
  const fee = subtotal ? zone.fee||0 : 0;
  return {subtotal,missing,fee,total:subtotal+fee,ready:!zone.unavailable && !missing && subtotal>0};
}
export function stages(zone){
  return ['Order received','In the oven',...(zone.collect?['Ready to collect','Collected']:['Out for delivery','Delivered'])];
}
