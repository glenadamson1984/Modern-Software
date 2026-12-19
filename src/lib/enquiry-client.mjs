const uncertain='Delivery could not be confirmed. Your message is still here. Please try again or email Glen directly.';

export async function sendEnquiry(payload, request=fetch, timeout=20000){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),timeout);
  try{
    const response=await request('/api/contact',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:payload,signal:controller.signal
    });
    const data=await response.json();
    if(typeof data?.message!=='string'||!data.message.trim())return {ok:false,message:uncertain};
    return {ok:response.ok,message:data.message};
  }catch{
    return {ok:false,message:uncertain};
  }finally{
    clearTimeout(timer);
  }
}

export function bindEnquiry(form){
  const button=form.querySelector('button[type="submit"]');
  const status=form.querySelector('[role="status"]');
  const payload=()=>JSON.stringify(Object.fromEntries(new FormData(form)));
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(button.disabled)return;
    const body=payload();
    const label=[...button.childNodes];
    button.disabled=true;
    button.textContent='Sending…';
    status.textContent='';
    try{
      const result=await sendEnquiry(body);
      if(!result.ok){
        status.textContent=result.message;
        return;
      }
      const changed=body!==payload();
      if(!changed)form.reset();
      status.textContent='Thank you. '+result.message+(changed?' Edits made while sending are still here and haven’t been submitted.':'');
      window.dispatchEvent(new CustomEvent('modern-software:enquiry-sent'));
    }finally{
      button.replaceChildren(...label);
      button.disabled=false;
    }
  });
}
