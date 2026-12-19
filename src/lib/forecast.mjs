export const rows = ['Cash sales','Materials','Payroll','Overheads'];
export const budget = [24000,8400,9200,3200];
export const sample = [22500,8100,9200,3500];
export const months = ['Apr','May','Jun','Jul','Aug','Sep'];
export const gbp = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(n);
export const net = ([sales,materials,payroll,overheads]) => sales-materials-payroll-overheads;
export function forecast(actual, growth=2, extra=0, machine=0) {
  const [sales,materials,payroll,overheads]=actual;
  let balance=8000+net(actual);
  return months.map((month,i)=>{
    const factor=(1+growth/100)**(i+1);
    const receipts=Math.round(sales*factor);
    const payments=Math.round(materials*factor)+payroll+overheads+extra+(i===1?machine:0);
    balance+=receipts-payments;
    return {month,receipts,payments,balance};
  });
}
