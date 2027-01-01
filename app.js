const $ = (id) => document.getElementById(id);
const petName = $('petName'), recipient = $('recipient'), petMessage = $('petMessage');
function updatePreview(){
  const name = (petName.value.trim() || 'Your furry friend').toUpperCase();
  $('cardPreview').innerHTML = `<span>🐾 A NOTE FROM <b>${escapeHTML(name)}</b></span><strong>HAPPY NEW YEAR!</strong><p>${escapeHTML(petMessage.value || 'Wishing you a pawsome year ahead!')}</p><small>CHRISTMAS CHEER • 2027</small>`;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
[petName,recipient,petMessage].forEach(el=>el.addEventListener('input',updatePreview));
$('greetingForm').addEventListener('submit',e=>{
  e.preventDefault();
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1500;
  const ctx=canvas.getContext('2d');
  const bg=ctx.createLinearGradient(0,0,1200,1500);bg.addColorStop(0,'#12372a');bg.addColorStop(1,'#081c15');ctx.fillStyle=bg;ctx.fillRect(0,0,1200,1500);
  ctx.strokeStyle='#e9bd5d';ctx.lineWidth=18;ctx.strokeRect(45,45,1110,1410);ctx.strokeStyle='#f8e9bf';ctx.lineWidth=3;ctx.strokeRect(67,67,1066,1366);
  ctx.textAlign='center';ctx.fillStyle='#eac66d';ctx.font='bold 38px Georgia';ctx.fillText('🐾  SANTA’S GOOD PAWS  🐾',600,170);
  ctx.fillStyle='#fff9ed';ctx.font='bold 92px Georgia';ctx.fillText('HAPPY NEW YEAR',600,330);ctx.fillStyle='#eac66d';ctx.font='bold 150px Georgia';ctx.fillText('2027',600,500);
  ctx.fillStyle='#fff9ed';ctx.font='42px Arial';ctx.fillText(`A little note from ${petName.value.trim()||'your furry friend'}`,600,660);
  const message=petMessage.value.trim()||'Wishing you a pawsome year ahead!';
  ctx.fillStyle='#fff9ed';ctx.font='italic 40px Georgia';wrapText(ctx,message,600,790,900,60);
  if(recipient.value.trim()){ctx.fillStyle='#eac66d';ctx.font='bold 30px Arial';ctx.fillText(`FOR ${recipient.value.trim().toUpperCase()}`,600,1120);}
  ctx.fillStyle='#eac66d';ctx.font='28px Arial';ctx.fillText('MORE TREATS • MORE TAIL WAGS • MORE JOY',600,1300);
  ctx.fillStyle='#fff9ed';ctx.font='24px Arial';ctx.fillText('Made with paws & Christmas cheer',600,1370);
  const a=document.createElement('a');a.download='santas-good-paws-new-year-2027.png';a.href=canvas.toDataURL('image/png');a.click();
});
function wrapText(ctx,text,x,y,maxWidth,lineHeight){const words=text.split(/\s+/);let line='';for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight;}else line=test;}if(line)ctx.fillText(line,x,y);}
let deferredPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('installBtn').hidden=false;});
$('installBtn').addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$('installBtn').hidden=true;});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
updatePreview();
