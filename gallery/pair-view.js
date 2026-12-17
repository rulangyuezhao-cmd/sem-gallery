function inspectPair(reset) {
  if ($('cards').dataset.ready !== id) return;
  const slots = $('pair').value.split(',').map(name => group(id).find(r => r[6] === name)[1]);
  const [a,b] = slots.map(k => $('c'+k).classes);
  const im = $('raw'), w = im.naturalWidth, h = im.naturalHeight;
  const size = Number($('size').value);
  const ctx = (key,width,height) => {
    const c = $(key);
    c.width = width; c.height = height;
    return c.getContext('2d');
  };
  if(reset){
    const bins = new Uint32Array(Math.ceil(w/64)*Math.ceil(h/64));
    let total = 0;
    for(let i=0;i<a.length;i++) if(a[i]!==b[i]){
      total++;
      bins[Math.floor(i/w/64)*Math.ceil(w/64)+Math.floor(i%w/64)]++;
    }
    const top = bins.indexOf(Math.max(...bins));
    focusXY = [top%Math.ceil(w/64)*64+32,Math.floor(top/Math.ceil(w/64))*64+32];
    $('difference').textContent = id+' · slots '+slots.join(' / ')+' · '+total.toLocaleString('en-US')+' pixels differ across the frame ('+(100*total/a.length).toFixed(2)+'%)';
  }
  const x=Math.max(0,Math.min(w-size,Math.round(focusXY[0]-size/2)));
  const y=Math.max(0,Math.min(h-size,Math.round(focusXY[1]-size/2)));
  const full=ctx('wide',w,h);
  full.drawImage(im,0,0);
  full.strokeStyle='#080d14'; full.lineWidth=10; full.strokeRect(x,y,size,size);
  full.strokeStyle='#ffdf59'; full.lineWidth=5; full.strokeRect(x,y,size,size);
  const detail=ctx('detail',size,size), diff=ctx('diff',size,size);
  for(const g of [detail,diff]) g.drawImage(im,x,y,size,size,0,0,size,size);
  const transitions={};
  const classes=['background','GIS','lamella','defect','vacuum'];
  let n=0;
  for(let j=0;j<size*size;j++){
    const i=(y+Math.floor(j/size))*w+x+j%size;
    if(a[i]===b[i]) continue;
    n++;
    const key=classes[a[i]]+' → '+classes[b[i]];
    transitions[key]=(transitions[key]||0)+1;
    diff.fillStyle=a[i]<b[i]?'#ff6b63':'#3debf8'; diff.fillRect(j%size,Math.floor(j/size),1,1);
  }

  $('cropStats').textContent='Crop at ('+x+', '+y+') · '+n.toLocaleString('en-US')+' changed pixels ('+(100*n/size**2).toFixed(2)+'%)';
  $('changes').replaceChildren();
  for(const [key,count] of Object.entries(transitions).sort((a,b)=>b[1]-a[1])){
    const el=document.createElement('span'), [u,v]=key.split(' → ');
    el.style.color=classes.indexOf(u)<classes.indexOf(v)?'#ff8d85':'#65ebf8';
    el.textContent=key+' · '+count+'　'; $('changes').append(el);
  }
}
let focusXY;
$('wide').onclick=e=>{
  const r=e.target.getBoundingClientRect();
  focusXY=[(e.clientX-r.left)*e.target.width/r.width,(e.clientY-r.top)*e.target.height/r.height];
  inspectPair(false);
};
$('pair').onchange=$('peak').onclick=()=>inspectPair(true);
$('size').onchange=()=>inspectPair(false);
for(const k of ['detail','diff']) $(k).onclick=()=>$(k).requestFullscreen();
for(const [key,frame,pair] of [['example1','img_0096',0],['example2','img_0015',1]]){
  $(key).onclick=()=>{
    $('pair').selectedIndex=pair; $('size').value='256';
    if(id===frame) inspectPair(true); else location.hash=frame;
  };
}
