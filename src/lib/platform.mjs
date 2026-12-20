export function platform(task,environment,connect){
  const field=environment==='offline'||environment==='device';
  const type=field?'app':task==='workflow'||task==='account'?'web':'site';
  const params=new URLSearchParams({type});
  if(task==='book')params.set('booking','1');
  if(task==='account')params.set('login','1');
  if(connect)params.set('sync','1');
  const reason={
    site:'Start with a link people can open from search or a message. Test the complete journey on a phone before deciding whether an install would help.',
    web:'A browser lets people return to the same records from different devices. Prototype one task with realistic permissions and a clear way to recover from errors.',
    app:environment==='offline'?'Prototype saving one change without signal. Reconnect after someone else edits the same record. Decide which version wins and show the user what happened.':'Test the exact device feature on the phones your users own. If a browser handles it reliably, compare a web version before committing to an app.'
  }[type];
  return {type,reason,query:params.toString()};
}
