function cloud(z,y,x,m){
 const card=document.createElement('article');card.style.marginTop='15px'
 card.innerHTML='<h3>3D reference · drag to rotate</h3><small>Sampled label surfaces in voxel coordinates. Crop faces omitted. Use the depth slider to reveal the interior.</small><canvas width=650 height=500 style="max-width:660px;margin:auto;touch-action:none;cursor:grab"></canvas><label>Keep slices through <output></output><input type=range min=1 max='+z+' value='+z+'></label>'
 document.querySelector('footer').before(card);card.id='cloudCard'
 const c=card.querySelector('canvas'),ctx=c.getContext('2d'),cut=card.querySelector('input'),pixels=ctx.createImageData(650,500),depth=new Float32Array(650*500)
 const at=i=>(m[i>>3]>>(7-i%8))&1,wh=x*y,pts=[]
 for(let i=0;i<wh*z;i++)if(at(i)){
 const u=i%x,v=Math.floor(i/x)%y,w=Math.floor(i/wh)
 if(!u||!v||!w||u===x-1||v===y-1||w===z-1)continue; if(!at(i-1)||!at(i+1)||!at(i-x)||!at(i+x)||!at(i-wh)||!at(i+wh))pts.push(i)
 }
 let ax=.48,ay=-.38,drag=null
 function paint(){
 const a=Math.sin(ax),b=Math.cos(ax),s=Math.sin(ay),t=Math.cos(ay),p=pixels.data
 const limit=+cut.value*wh,step=Math.max(1,Math.ceil(pts.length/430000))
 depth.fill(-1000);p.fill(0);card.querySelector('output').textContent=cut.value+' of '+z
 for(let j=0;j<pts.length;j+=step){
  const i=pts[j];if(i>=limit)break
  const u=i%x-x/2,v=Math.floor(i/x)%y-y/2,w=(Math.floor(i/wh)-z/2)*(z===95?.5:1)
  const h=w*b-u*a,dist=v*s+h*t,px=Math.round(325+1.2*(u*b+w*a)),py=Math.round(250+1.2*(v*t-h*s))
  const lum=(.69+dist*.0016)*(.8+.17*(at(i+x)-at(i-x))+.1*(at(i+1)-at(i-1)))
  for(let q=0;q<4;q++){let idx=px+(q&1)+(py+(q>>1))*650;if(depth[idx]>=dist)continue
  depth[idx]=dist;p[idx*4]=lum*115;p[idx*4+1]=lum*255;p[idx*4+2]=lum*222;p[idx*4+3]=255}
 }
 ctx.putImageData(pixels,0,0)
 }
 c.onpointerdown=e=>{drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(!drag)return;ax+=(e.clientX-drag[0])*.012;ay+=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY];paint()}
 c.onlostpointercapture=()=>drag=null;cut.oninput=paint;paint()
}

