export const money = pence => (pence/100).toLocaleString('en-GB',{style:'currency',currency:'GBP'});
function hundredths(input,max){
 const value=String(input).trim();
 if(!/^\d+(?:\.\d{1,2})?$/.test(value)||Number(value)>max)throw new RangeError('Invalid amount');
 const [whole,fraction='']=value.split('.');
 return Number(whole)*100+Number(fraction.padEnd(2,'0'));
}
export function quote(lines,percent='0'){
 const items=lines.map(({quantity,rate})=>{
   const units=hundredths(quantity,9999);
   if(!units)throw new RangeError('Enter a quantity');
   const price=hundredths(rate,99999);
   return {units:units/100,price,amount:Math.round(units*price/100)};
 });
 const subtotal=items.reduce((sum,item)=>sum+item.amount,0);
 const tax=Math.round(subtotal*hundredths(percent,100)/10000);
 return {items,subtotal,tax,total:subtotal+tax};
}
