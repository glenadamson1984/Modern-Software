export function paymentSplit(total,percent){
 const points=hundredths(percent,100);
 // Multiply only the remainder before rounding so large quotes retain every penny.
 const deposit=Math.floor(total/10000)*points+Math.round((total%10000)*points/10000);
 return {deposit,balance:total-deposit};
}

export const money = pence => (pence/100).toLocaleString('en-GB',{style:'currency',currency:'GBP'});
export function marginCheck(subtotal,cost,target){
 const spend=hundredths(cost,999999999);
 const points=hundredths(target,99.99);
 const profit=subtotal-spend;
 const minimum=Math.max(1,Math.ceil(spend*10000/(10000-points)));
 return {profit,minimum,gap:Math.max(0,minimum-subtotal),
   percent:subtotal?profit*100/subtotal:null,
   markup:spend?profit*100/spend:null};
}
export function quoteFlexibility(subtotal,cost,target){
 const {minimum}=marginCheck(subtotal,cost,target);
 const share=10000-hundredths(target,99.99);
 const maxCost=Math.floor(subtotal/10000)*share+Math.floor((subtotal%10000)*share/10000);
 return {discount:Math.max(0,subtotal-minimum),overrun:Math.max(0,maxCost-hundredths(cost,999999999))};
}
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
