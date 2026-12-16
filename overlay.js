const colors=['#9fa8b6','#ffc64a','#49eb92','#ff495b','#54acff'],names=['Background','GIS film','Lamella','Cracks & holes','Vacuum']
const ctx=overlay.getContext('2d'),message=document.getElementById('status')
let slot='',current='',masks={},ready=false
legend.innerHTML=names.map((v,i)=>'<label style="color:'+colors[i]+'"><input type=checkbox '+(i?'checked':'')+'>'+i+' '+v+'</label>').join('')
function loadMasks(i,w,h){
 if(current===i)return
 current=i;ready=false;masks={};overlay.width=w;overlay.height=h
 paint()
 const script=document.createElement('script')
 script.src='layers/'+i+'.js'
 script.onload=()=>script.remove()
 script.onerror=()=>{if(current===i)message.textContent='Layer file missing'}
 document.body.append(script)
}
async function receive(i,enc){
 if(current!==i)return
 const temp=document.createElement('canvas'),c=temp.getContext('2d',{willReadFrequently:true})
 const w=temp.width=overlay.width,h=temp.height=overlay.height
 const decoded={}
 for(const k of 'ABCD'){
  const img=new Image();img.src='data:image/png;base64,'+enc[k];await img.decode()
  if(i!==current)return
  c.drawImage(img,0,0)
  const rgba=c.getImageData(0,0,w,h).data,m=decoded[k]=new Uint8Array(w*h)
  for(let j=0;j<m.length;j++)m[j]=rgba[4*j]
 }
 masks=decoded;ready=true;paint()
}
function fade(){overlay.style.opacity=styleMode.value==='Mask only'?1:alpha.value/100}
function paint(){
 const w=overlay.width,h=overlay.height
 ctx.clearRect(0,0,w,h)
 document.querySelectorAll('[data-slot]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.slot===slot))
 if(!slot){message.textContent='Raw SEM · no overlay';return}
 if(!ready){message.textContent='Loading masks…';return}
 const key=slot==='R'?refs[current]:slot,m=masks[key],out=ctx.createImageData(w,h),pixels=out.data
 const rgb=colors.map(v=>v.slice(1).match(/../g).map(x=>parseInt(x,16)))
 const enabled=Array.from(legend.querySelectorAll('input'),x=>x.checked)
 let defects=0
 for(let j=0;j<m.length;j++){
  const v=m[j],p=4*j
  if(v===3)defects++
  if(styleMode.value==='Mask only')pixels[p+3]=255
  if(!enabled[v])continue
  if(styleMode.value==='Outlines'&&!(j%w&&m[j-1]!==v||j%w<w-1&&m[j+1]!==v||j>=w&&m[j-w]!==v||j<m.length-w&&m[j+w]!==v))continue
  pixels[p]=rgb[v][0];pixels[p+1]=rgb[v][1];pixels[p+2]=rgb[v][2];pixels[p+3]=255
 }
 ctx.putImageData(out,0,0);fade()
 message.textContent=(slot==='R'?'Proofread reference · slot ':'Candidate ')+key+' · '+defects.toLocaleString()+' crack / hole pixels in this mask'
}
document.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{slot=b.dataset.slot;paint()})
legend.onchange=styleMode.onchange=paint;alpha.oninput=fade
const hold=document.getElementById('blink')
hold.onpointerdown=e=>{hold.setPointerCapture(e.pointerId);overlay.hidden=true;overlay.style.visibility='hidden'}
hold.onlostpointercapture=()=>{overlay.hidden=false;overlay.style.visibility='visible'}
d.onclose=()=>{slot='';paint()}
