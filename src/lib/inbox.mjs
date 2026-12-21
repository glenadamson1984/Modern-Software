export const inbox = 'info@modern-software.co.uk';
export const sites = {
  'eleven-practice': {name:'Eleven Practice', url:'https://elevenpractice.co.uk/', topic:'new 11+ activities and printable practice packs'},
  'irish-golf': {name:'My Irish Golf Trip', url:'https://myirishgolftrip.com/', topic:'golf itineraries and trip planning tools'},
  'ireland-by-invitation': {name:'Ireland by Invitation', url:'https://irelandbyinvitation.com/', topic:'family itineraries and travel planning tools'},
  'glen-adamson': {name:'Glen Adamson', url:'https://www.glenadamson.co.uk/'}
};

export function consentText(site) {
  return 'I want Modern Software to email me about ' + site.topic + ' from ' + site.name + '.';
}

export function productRequest(body) {
  if (!Object.hasOwn(sites, body.product)) return null;
  const site = sites[body.product];
  const base = {email:body.email, website:body.website, source:site.name, medium:'website', product:body.product};
  if (body.intent === 'contact') return {...base, name:body.name, message:body.message, service:'Contact', intent:'contact'};
  if (body.intent !== 'updates' || !site.topic || body.consent !== 'yes') return null;
  return {...base, name:'Email updates request', message:consentText(site), service:'Email updates', intent:'updates'};
}

export function notification(data, leadId) {
  const site = data.product && sites[data.product];
  const subject = site ? site.name + (data.intent === 'updates' ? ' — Email updates request' : ' — New enquiry') : 'Modern Software — New project enquiry';
  const fields = Object.entries(data).filter(([,value])=>value).map(([key,value])=>key+': '+value);
  if (leadId) fields.push('Private inbox: https://www.modern-software.co.uk/leads');
  return {to:inbox, from:'glen.adamson@modern-software.co.uk', replyTo:data.email, subject, text:fields.join('\n\n')};
}
