export const campaignFields=['source','medium','campaign'];

// Reject an entire malformed label instead of retaining fragments of an address or URL.
export function campaignLabel(raw){
  if(typeof raw!=='string')return '';
  const label=raw.trim();
  return /^[a-z0-9][a-z0-9 _.-]{0,119}$/i.test(label) &&
    !/\d(?:[ .-]*\d){8}/.test(label) ? label : '';
}

export function campaignFrom(search){
  const params=new URLSearchParams(search);
  const result={};
  for(const key of campaignFields){
    const values=params.getAll('utm_'+key);
    const label=values.length===1?campaignLabel(values[0]):'';
    if(label)result[key]=label;
  }
  return result;
}
