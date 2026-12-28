'use strict'
const $=id=>document.getElementById(id)
const $$=sel=>[...document.querySelectorAll(sel)]
const paths={
 ink:'<path d="m3 21 3-11 10-5 3 3-5 10Z"/><path d="m3 21 6.5-6.5M14 4l2-2 6 6-2 2"/><circle cx="11" cy="13" r="2"/>',
 book:'<path d="M12 6c-3-2-6-2.5-10-1v14c4-1.5 7-1 10 1 3-2 6-2.5 10-1V5c-4-1.5-7-1-10 1v14"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 split:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5"/>',
 expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
 shrink:'<path d="M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 hidden:'<path d="M3 3l18 18M6 6.5 2 12s5 9 14 6.5M10 5Q18 4 22 12l-3 4M9.7 9.8a3.2 3.2 0 0 0 4.5 4.5"/>',
 back:'<path fill="currentColor" stroke="none" d="M18.8 5.9q0-1.7-1.5-.8l-9 6.1q-1 .8 0 1.6l9 6.1q1.5.9 1.5-.8Z"/><path d="M5.5 5.8v12.4" stroke-width="2.3"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 4.8Q6 2.7 8 3.7l12 7q2 1.3 0 2.6L8 20.3q-2 1-2-1.1Z"/>',
 pause:'<path stroke-width="4" d="M8 5.8v12.4M16 5.8v12.4"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>',
 text:'<path d="M5 2h10l4 4v16H5zM9 9h5m-5 4h6m-6 4h5"/>',
 photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 18 5-5 3 3 5-6 5 6"/><circle cx="8" cy="9" r="1.2"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>'
}
paths.next='<g transform="translate(24 0) scale(-1 1)">'+paths.back+'</g>'
function icon(name){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+paths[name]+'</svg>'}
$$('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
function control(id,name,label){
 const b=$(id);b.innerHTML=icon(name);b.title=label;b.setAttribute('aria-label',label)
}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
let mode='combined',language='hu',index=0,preview=null,marks=true,playing=false,rate=1,timer=0
let zoom=1,panX=0,panY=0,width=0,height=0,baseScale=1,scale=1,origin=[0,0],ready=false
const view=$('view'),canvas=$('paper'),ctx=canvas.getContext('2d'),photo=new Image(),tag=$('tag')
// All channels are sampled in the same coordinate system. No letter
// contours or transcription guesses contribute to the image.
function readInk(card,stamp){
 const W=410,H=360,N=W*H
 const field=()=>new Float32Array(N)
 const C=field(),S=field()
 function ramp(x,lo,hi){
   const t=clamp((x-lo)/(hi-lo),0,1)
   return t*t*(3-2*t)
 }
 function smooth(a,r){
   const mid=field(),out=field()
   for(let y=0;y<H;y++){
     const i=y*W
     let total=0
     for(let x=-r;x<W;x++){
       if(x+r<W)total+=a[i+x+r]
       if(x>r)total-=a[i+x-r-1]
       if(x>=0)mid[i+x]=total/(1+Math.min(r,x)+Math.min(r,W-1-x))
     }
   }
   for(let x=0;x<W;x++){
     let total=0
     for(let y=-r;y<H;y++){
       if(y+r<H)total+=mid[(y+r)*W+x]
       if(y>r)total-=mid[(y-r-1)*W+x]
       if(y>=0)out[y*W+x]=total/(1+Math.min(r,y)+Math.min(r,H-1-y))
     }
   }
   return out
 }
 // Restrict the stamp to the paper that is facing the camera. Taper
 // the edge of the turned-up corner and exclude the wood and its shadow.
 function mask(u,v){
   const curl=ramp(u+.19*(v-55),103,122)
   const left=Math.max(curl,ramp(v-.16*(u-60),98,114))
   return left*ramp(u,25,36)*ramp(v,21,31)*ramp(v,332,323)*ramp(u,401,388)
 }
 function blue(data,p,onStamp){
   const r=data[p],g=data[p+1],b=data[p+2]
   const hue=.75*(b-r)+.4*(b-g)
   const tone=onStamp?238-r:220-r
   const chroma=onStamp?hue-10:hue+12
   return Math.max(0,(chroma*.78+tone*.51)*ramp(chroma,-19,15))
 }
 const raw=new Float32Array(stamp.length/4)
 for(let i=0;i<raw.length;i++)raw[i]=blue(stamp,i*4,true)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const i=y*W+x
   C[i]=blue(card,i*4,false)
   const [u,v]=stampAt(x+.5,y+.5),a=Math.floor(u-.5),b=Math.floor(v-.5)
   const k=b*450+a,tx=u-.5-a,ty=v-.5-b
   const top=raw[k]+tx*(raw[k+1]-raw[k]),bottom=raw[k+450]+tx*(raw[k+451]-raw[k+450])
   S[i]=(top+ty*(bottom-top))*mask(u,v)
 }
 // Remove slow changes in the two different paper tones before measuring
 // ink. A little local contrast keeps narrow pen strokes from filling in.
 function normalise(f,stamp){
   const base=smooth(smooth(f,7),5),near=smooth(f,1)
   const out=field()
   for(let i=0;i<N;i++){
     const signal=f[i]+.4*(f[i]-near[i])-.62*base[i]-(stamp?7:4)
     out[i]=ramp(signal,-6,stamp?95:89)**.72
   }
   return out
 }
 const c=normalise(C,false),s=normalise(S,true)
 // Some of the stamp also carries a displaced repeat of a stroke.
 // Favour the sharper card where it still has ink, especially if
 // a corresponding pen stroke appears at the repeat offset. Never
 // copy pixels from a neighbouring position into the merged image.
 const cw=smooth(smooth(c,6),5),local=smooth(c,1),merged=field()
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const i=y*W+x
   const dx=.044*(y-153),dy=.053*(260-x)
   const ex=Math.round(x+dx),ey=Math.round(y+dy)
   const echo=ex>=0&&ex<W&&ey>=0&&ey<H?local[ey*W+ex]*ramp(dx*dx+dy*dy,12,40):0
   const weight=ramp(cw[i],.018,.17)
   const gain=(1-.80*weight)*(1-.80*echo)
   const a=c[i],b=s[i]*gain
   merged[i]=Math.max(a,b)+.22*Math.min(a,b)*(1-Math.max(a,b))
 }
 // Reduce smear over the entire stamp. Use the unsaturated measurement
 // before display contrast, and compensate for the dark right corner.
 const base=smooth(smooth(S,7),5),signal=field()
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const i=y*W+x,corner=ramp(x,240,330)*ramp(y,228,288)
   signal[i]=Math.max(0,(S[i]-(.415+.28*corner+.11*ramp(y,251,178))*base[i]-6)/(113+16*corner))
 }
 const resolved=reduceSmear(signal),near=smooth(resolved,1),wide=smooth(resolved,4)
 const clean=s.slice(),blend=merged.slice()
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const i=y*W+x,corner=ramp(x,230,330)*ramp(y,224,279),upper=ramp(y,274,209)
   // Taper at the crop boundary. Fine upper strokes need less contrast
   // and a gentler tone curve to keep faint joins intact.
   const t=.64+.36*ramp(Math.min(x,W-1-x,y,H-1-y),0,10)
   const v=resolved[i]+(.28+.51*upper)*(near[i]-resolved[i])+(.13+.41*corner-.09*upper)*(resolved[i]-wide[i])
   const corrected=clamp((v-.01)*(1.22-.20*upper),0,1)**(1-.24*upper)
   clean[i]=s[i]+t*.92*(corrected-s[i])
   // Prefer intact card strokes in dense patches. Where the card lost
   // ink, let the recovered stamp trace bridge the missing segments.
   const a=c[i],b=corrected*(1-.93*ramp(cw[i],.014,.144))
   const combined=Math.max(a,b)+.24*Math.min(a,b)*(1-Math.max(a,b))
   blend[i]=merged[i]+t*(combined-merged[i])
 }
 return {c,s,merged,clean,blend}
}

const shapes={}
let contrastInput=null,fields=null,faint=true
function svgElement(type,attributes,parent){
 const el=document.createElementNS('http://www.w3.org/2000/svg',type)
 for(const [k,v] of Object.entries(attributes))el.setAttribute(k,v)
 parent.append(el)
 return el
}
function pathsFor(key){
 if(!shapes[key]){
   if(!fields){
     const {c,clean,both}=separate(...contrastInput)
     fields={c,s:clean,merged:both}
     contrastInput=null
   }
   const v=shapes[key]=vectorize(fields[key])
   delete fields[key]
   for(const tone of ['light','dark']){
     svgElement('path',{id:'path-'+key+'-'+tone,'fill-rule':'evenodd',fill:tone==='light'?'#8b9db8':'#18396c',d:v[tone]},$('inkDefinitions'))
   }
 }
 return shapes[key]
}
function showVectors(dx,dy){
 pathsFor(plate)
 const svg=$('extraction')
 if(svg.dataset.source!==plate){
   svg.dataset.source=plate
   $('inkFaint').setAttribute('href','#path-'+plate+'-light')
   $('inkBold').setAttribute('href','#path-'+plate+'-dark')
   svg.setAttribute('aria-label',inkLayers[plate]+' · extracted ink contours')
 }
 $('inkFaint').setAttribute('visibility',faint?'visible':'hidden')
 $('inkGroup').setAttribute('transform','translate('+dx+' '+dy+') scale('+scale+')')
}
function samplePairs(){
 if(!ready||$('examples').dataset.set)return
 $('examples').dataset.set='yes'
 pathsFor('merged')
 for(const b of $$('[data-sample]')){
   const i=Number(b.dataset.sample),w=words[i],svg=b.querySelector('svg')
   const x=w.x1-1,y=w.y1-1
   const width=w.x2-w.x1+2,height=w.y2-w.y1+2
   svg.setAttribute('viewBox',[x,y,width,height].join(' '))
   const clip=svgElement('clipPath',{id:'sample-'+i},svg)
   svgElement('rect',{x,y,width,height},clip)
   const crop=svgElement('g',{'clip-path':'url(#sample-'+i+')'},svg)
   for(const tone of ['light','dark'])svgElement('use',{href:'#path-merged-'+tone},crop)
 }
}
$('faint').onclick=()=>{
 faint=!faint
 $('faint').setAttribute('aria-checked',String(faint))
 draw()
}
function saveSVG(name,xml){
 const link=document.createElement('a')
 link.download=name+'.svg'
 link.href=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml;charset=utf-8'}))
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
$('exportSheet').onclick=()=>saveSVG('under-the-stamp-transcription',transcriptionSheet(pathsFor('merged')))
$('exportInk').onclick=()=>{
 const key=mode==='vector'?plate:'merged',withFaint=mode!=='vector'||faint
 const suffix=(key==='merged'?'':'-'+(key==='c'?'card':'stamp'))+(withFaint?'':'-strong')
 saveSVG('under-the-stamp-ink'+suffix,inkSheet(pathsFor(key),key,withFaint))
}

const plates={}
let plate='merged',reduce=true
// Sample only the photographed RGB values, using the same registration as
// the ink layers. Keep the full photograph available in its native frame.
function alignedStamp(data,w,h){
 const layer=document.createElement('canvas')
 layer.width=w;layer.height=h
 const g=layer.getContext('2d'),out=g.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const [u,v]=stampAt(x+.5,y+.5)
   const sx=clamp(u-.5,0,449),sy=clamp(v-.5,0,359)
   const a=Math.min(448,Math.floor(sx)),b=Math.min(358,Math.floor(sy)),p=sx-a,q=sy-b
   const i=4*(y*w+x),k=4*(b*450+a)
   for(let j=0;j<3;j++){
     const t=k+j
     out.data[i+j]=(1-q)*((1-p)*data[t]+p*data[t+4])+q*((1-p)*data[t+1800]+p*data[t+1804])
   }
   out.data[i+3]=255
 }
 g.putImageData(out,0,0)
 return layer
}
function combine(){
 const W=410,H=360
 const scratch=document.createElement('canvas')
 scratch.width=450;scratch.height=H
 const ctx=scratch.getContext('2d',{willReadFrequently:true})
 ctx.setTransform(-1,0,0,1,800,-300)
 ctx.drawImage(photo,0,0)
 const stamp=ctx.getImageData(0,0,450,H).data
 ctx.setTransform(0,1,-1,0,1055,-390)
 ctx.drawImage(photo,0,0)
 const crop=ctx.getImageData(0,0,W,H),card=crop.data
 const surface=plates.card=document.createElement('canvas')
 surface.width=W;surface.height=H
 surface.getContext('2d').putImageData(crop,0,0)
 contrastInput=[card,stamp]
 plates.stamp=alignedStamp(stamp,W,H)
 const ink=readInk(card,stamp)
 for(const key of ['merged','c','s','map','map-c','map-s','map-clean','map-clean-s','clean','blend']){
   const layer=plates[key]=document.createElement('canvas')
   layer.width=W;layer.height=H
   const g=layer.getContext('2d'),out=g.createImageData(W,H),rgb=out.data
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
     const i=y*W+x,p=i*4
     if(key.startsWith('map')){
       // Both surfaces contribute independently, before any blending.
       // Use the same stamp measurement as the single-surface view.
       const c=key.endsWith('-s')?0:ink.c[i]
       const s=key==='map-c'?0:key.startsWith('map-clean')?ink.clean[i]:ink.s[i]
       const both=c*s
       const bg=(1-c)*(1-s),a=c-both,b=s-both
       rgb[p]=251*bg+34*a+191*b+30*both
       rgb[p+1]=249*bg+81*a+79*b+24*both
       rgb[p+2]=242*bg+177*a+45*b+61*both
       rgb[p+3]=255
     }else{
       // A common paper tone in all three plates lets the eye compare the
       // same pen strokes without movement or changes in the background.
       const fibre=clamp(card[p+1]-222,-32,30)*(1-ink.c[i])*.38
       const value=ink[key][i]
       rgb[p]=(239+fibre)*(1-value)+25*value
       rgb[p+1]=(231+fibre)*(1-value)+56*value
       rgb[p+2]=(207+fibre)*(1-value)+118*value
       rgb[p+3]=255*clamp(Math.min(x,W-1-x,y,H-1-y)/6,0,1)
     }
   }
   g.putImageData(out,0,0)
 }
}
let tracesOnly=false,initial=true
const outside=[
 {hu:'…-LAP',en:'printed fragment',note:'Only the end of the printed heading is in the frame. The dash is visible before LAP.',x1:0,y1:724,x2:169,y2:796},
 {hu:'Ilike',en:'possible name',uncertain:true,note:'This larger word is on the address line. The opening flourish could be a capital I. The rest of the name or address is cropped out.',x1:82,y1:1186,x2:433,y2:1347},
 {hu:'…n.',en:'partial ending',uncertain:true,note:'A few letters and a period are visible. Both the left and lower edges of the picture interrupt this line.',x1:0,y1:1436,x2:133,y2:1505}
].map((w,j)=>({...w,i:words.length+j,extra:true}))
const allWords=[...words,...outside]
let extra=null
const selected=()=>allWords[preview??extra??index]
function geometry(){
 let size
 if(mode==='original'){origin=[576,768];size=[1152,1536]}
 else{
   origin=[205,180]
   const margin=width<485?100:116
   size=[438,360*height/Math.max(125,height-margin)]
 }
 baseScale=Math.min(width/size[0],height/size[1]);scale=baseScale*zoom
}
function screen(x,y){return [(x-origin[0])*scale+width/2+panX,(y-origin[1])*scale+height/2+panY]}
// Sample both long edges. A wide word can cross several spline cells.
function stampOutline({x1,y1,x2,y2}){
 const n=Math.ceil((x2-x1)/16),top=[],bottom=[]
 for(let j=0;j<=n;j++){
   const x=x1+(x2-x1)*(j/n)
   top.push(stampAt(x,y1))
   bottom.push(stampAt(x,y2))
 }
 return top.concat(bottom.reverse())
}
function regions(w){
 const {x1,y1,x2,y2}=w
 const card=[[x1,y1],[x2,y1],[x2,y2],[x1,y2]]
 if(w.extra||mode!=='original')return [card]
 return [card.map(([x,y])=>[390+y,1055-x]),stampOutline(w).map(([u,v])=>[800-u,300+v])]
}
function bbox(poly){
 const a=poly.map(p=>p[0]),b=poly.map(p=>p[1])
 const x=Math.min(...a),y=Math.min(...b),r=Math.max(...a),d=Math.max(...b)
 return {x,y,r,d,cx:(r+x)/2,cy:(d+y)/2,w:r-x,h:d-y}
}
function toDisplay(poly){return poly.map(p=>screen(...p))}
function boundPan(){
 const [w,h]=mode==='original'?[1152,1536]:[520,432]
 const dx=Math.max(0,(scale*w-width)/2+width*.17),dy=Math.max(0,(scale*h-height)/2+height*.2)
 panX=clamp(panX,-dx,dx);panY=clamp(panY,-dy,dy)
 if(zoom===1)panX=panY=0
}
function ensureVisible(){
 if(zoom===1)return
 const list=regions(selected()).map(p=>bbox(toDisplay(p)))
 const dist=a=>Math.hypot(a.cx-width/2,a.cy-height/2)
 const b=list.sort((a,b)=>dist(a)-dist(b))[0]
 if(b.x<18||b.r>width-18)panX+=width/2-b.cx
 if(b.y<65||b.d>height-58)panY+=height/2-b.cy
 boundPan()
}
function draw(){
 if(!ready||!width)return
 geometry();boundPan()
 const [dx,dy]=screen(0,0)
 ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0)
 ctx.fillStyle=mode==='map'?'#fbf9f2':'#373633';ctx.fillRect(0,0,width,height)
 ctx.translate(dx,dy);ctx.scale(scale,scale);ctx.imageSmoothingQuality='high'
 if(mode==='vector'){showVectors(dx,dy)}
 else if(mode==='original'){ctx.drawImage(photo,0,0)}
 else if(mode==='map'){
   const source=plate==='merged'?'':'-'+plate
   const key=reduce&&plate!=='c'?'map-clean':'map'
   ctx.drawImage(plates[key+source],0,0)
 }
 else if(mode==='photo'){
   if(plate!=='s')ctx.drawImage(plates.card,0,0)
   if(plate!=='c'){
     ctx.save()
     if(plate==='merged'){
       const edge=(width*split/100-dx)/scale
       ctx.beginPath();ctx.rect(edge,0,Math.max(0,410-edge),360);ctx.clip()
     }
     ctx.drawImage(plates.stamp,0,0)
     ctx.restore()
   }
 }else{
   ctx.save();ctx.transform(0,1,-1,0,1055,-390);ctx.drawImage(photo,0,0);ctx.restore()
   const key=reduce?({s:'clean',merged:'blend',c:'c'})[plate]:plate
   ctx.drawImage(plates[key],0,0)
 }
 $('zoom').textContent=Math.round(100*zoom)+'%'
 $('less').disabled=zoom<=1;$('more').disabled=zoom>=5
 highlight()
}
function highlight(){
 const w=selected();$('spots').replaceChildren();tag.hidden=true
 if(!ready||!marks||!width)return
 const boxes=regions(w).map(toDisplay)
 for(const poly of boxes){
   const mark=document.createElementNS('http://www.w3.org/2000/svg','polygon')
   mark.setAttribute('points',poly.map(p=>p.join(',')).join(' '))
   if(w.lost)mark.setAttribute('stroke-dasharray','5 3')
   $('spots').append(mark)
 }
 const visible=boxes.map(bbox).filter(b=>b.r>0&&b.x<width&&b.d>0&&b.y<height)
 if(!visible.length)return
 const b=visible.at(-1)
 tag.hidden=false;tag.textContent=tracesOnly&&!w.extra?w.traces:w.hu+(w.uncertain&&!w.lost?'?':'');tag.lang='hu'
 const tw=tag.offsetWidth,th=tag.offsetHeight,tx=clamp(b.cx,tw/2+8,width-tw/2-8)
 const lower=b.y-th<(width<=585?56:70)
 const fl=lower&&b.d+th>height-60
 tag.className=fl?'floating':lower?'below':''
 tag.style.left=tx+'px';tag.style.top=(fl?height-66:lower?b.d+9:b.y-9)+'px'
 tag.style.setProperty('--pointer',clamp(b.cx-tx+tw/2,12,tw-12)+'px')
}
function detail(){
 const w=allWords[extra??index]
 for (const f of $$('#detail figure'))f.hidden=!!w.extra
 $('wordTitle').textContent=tracesOnly&&!w.extra?w.traces:w.hu
 $('ref').textContent=w.extra?'Outside the stamp':'Line '+String(w.line).padStart(2,'0')+'  ·  '+(w.lost?'Unresolved passage':w.uncertain?'Tentative reading':'Clear reading')
 $('meaning').textContent=tracesOnly&&w.uncertain&&!w.extra&&!w.lost?'Proposed · '+w.hu:w.en
 $('note').textContent=w.note
 if(!ready||w.extra)return
 for(const type of ['card','stamp']){
    const node=$(type+'Sample'),g=node.getContext('2d'),card=type==='card'
    const corners=[[w.x1,w.y1],[w.x2,w.y1],[w.x2,w.y2],[w.x1,w.y2]]
    const b=bbox(card?corners:stampOutline(w))
    node.width=Math.round(node.clientWidth*2);node.height=Math.round(node.clientHeight*2)
    const f=Math.min(node.width/(b.w+14),node.height/(b.h+9))
    g.translate(node.width/2,node.height/2);g.scale(f,f);g.translate(-b.cx,-b.cy)
    g.save()
    if(card)g.transform(0,1,-1,0,1055,-390);else g.transform(-1,0,0,1,800,-300)
    g.drawImage(photo,0,0);g.restore()
    g.beginPath();g.rect(b.cx-node.width/f,b.cy-node.height/f,2*node.width/f,2*node.height/f)
    g.rect(b.x-1,b.y-1,b.w+2,b.h+2)
    g.fillStyle='rgba(28,29,34,.28)';g.fill('evenodd')
 }
}
function resize(){
 const prev=baseScale
 width=view.clientWidth;height=view.clientHeight
 const dpr=clamp(devicePixelRatio,1,3)
 canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr)
 geometry()
 panX*=baseScale/prev;panY*=baseScale/prev
 draw();detail()
}
function setZoom(target,cx=width/2,cy=height/2){
 target=clamp(target,1,5)
 const ratio=target/zoom
 panX=(cx-width/2)*(1-ratio)+panX*ratio;panY=(cy-height/2)*(1-ratio)+panY*ratio
 zoom=target;draw()
}
function stepZoom(mult){
 const b=bbox(toDisplay(regions(selected())[0]))
 setZoom(zoom*mult,clamp(b.cx,0,width),clamp(b.cy,0,height))
 ensureVisible();draw()
}
// The original portrait photograph has its own camera. Everything else
// shares a centre and zoom, including the two sides of the photo divider.
let savedFrame=null,split=50
function changeMode(next,key=plate){
 const original=next==='original',returning=mode==='original'&&!original
 if(original&&mode!=='original'){
   savedFrame={zoom,x:panX/baseScale,y:panY/baseScale,index}
   zoom=1;panX=panY=0
 }
 mode=next;plate=key;extra=preview=null
 $('window').dataset.mode=mode
 $('outside').hidden=!original
 $('compare').hidden=original
 $('extraction').style.display=mode==='vector'?'block':'none'
 $('faint').hidden=mode!=='vector'
 $('restore').hidden=plate==='c'||(mode!=='combined'&&mode!=='map')
 $('split').hidden=mode!=='photo'||plate!=='merged'
 $('fullPhoto').hidden=mode!=='photo'&&!original
 $('fullPhoto').title=original?'Return to aligned photos':'Show the original photograph'
 $('fullPhoto').textContent=original?'Back':'Full photo'
 for(const b of $$('#modes button'))b.setAttribute('aria-pressed',b.dataset.mode===(original?'photo':mode))
 for(const b of $$('[data-plate]'))b.setAttribute('aria-pressed',b.dataset.plate===plate)
 if(returning&&savedFrame){
   zoom=savedFrame.zoom
   geometry()
   panX=savedFrame.x*baseScale;panY=savedFrame.y*baseScale
   if(index!==savedFrame.index)ensureVisible()
   savedFrame=null
 }
 draw();paint();detail()
 const label={combined:'Enhanced',vector:'Ink only',map:'Ink map',photo:'Photo'}[mode]
 $('announcer').textContent=original?'Original photo':label+', '+inkLayers[plate]+(mode==='map'?', blue card, rust stamp, navy overlap':'')
}
const divider=$('split')
function moveDivider(value){
 split=clamp(Math.round(value),5,95)
 divider.style.left=split+'%'
 divider.setAttribute('aria-valuenow',split)
 divider.setAttribute('aria-valuetext',split+'% card, '+(100-split)+'% stamp')
 draw()
}
divider.onpointerdown=e=>{
 if(e.button===0)divider.setPointerCapture(e.pointerId)
}
divider.onpointermove=e=>{
 if(divider.hasPointerCapture(e.pointerId))moveDivider(100*targetPt(e)[0]/width)
}
divider.onkeydown=e=>{
 const values={ArrowLeft:split-5,ArrowRight:split+5,Home:5,End:95}
 if(!Object.hasOwn(values,e.key))return
 e.preventDefault();e.stopPropagation();moveDivider(values[e.key])
}
function toggleExpand(){
 const expanded=document.body.classList.toggle('enlarged')
 control('expand',expanded?'shrink':'expand',expanded?'Exit expanded view':'Expand viewer')
 for(const el of $$('header,.script,#detail,.closeRead'))el.inert=expanded
 resize()
}
function toggleMarks(force){
 marks=force??!marks
 control('showMarks',marks?'eye':'hidden',marks?'Hide highlights':'Show highlights')
 $('showMarks').setAttribute('aria-pressed',String(marks));highlight()
}
const targetPt=e=>{const r=view.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function hit(x,y){
 let answer=null,score=Infinity
 for(const w of mode==="original"?allWords:words){
  for(const p of regions(w)){
   const b=bbox(toDisplay(p))
   if(x<b.x-3||x>b.r+3||y<b.y-3||y>b.d+3)continue
   const diff=Math.hypot((x-b.cx)/b.w,(y-b.cy)/b.h)
   if(diff<score){score=diff;answer=w.i}
  }
 }
 return answer
}
const pointers=new Map()
let moved=false,startX=0,startY=0
function pinch(){
 const [[x,y],[u,v]]=Array.from(pointers.values())
 return [Math.max(1,Math.hypot(x-u,y-v)),(x+u)/2,(y+v)/2]
}
view.onpointerdown=e=>{
 if(e.button!==0)return
 const p=targetPt(e);view.setPointerCapture(e.pointerId);pointers.set(e.pointerId,p)
 moved=pointers.size>1;[startX,startY]=p;hover(null);view.style.cursor='grabbing'
}
view.onpointermove=e=>{
 const [x,y]=targetPt(e)
 if(!pointers.has(e.pointerId)){
   if(e.pointerType==='mouse'){
    const n=hit(x,y);view.style.cursor=n!==null?'pointer':'grab';hover(n)
   }
   return
 }
 const [ox,oy]=pointers.get(e.pointerId),old=pointers.size===2?pinch():null
 pointers.set(e.pointerId,[x,y])
 moved=moved||Math.hypot(x-startX,y-startY)>5
 if(!moved)return
 if(old){
    const [d,cx,cy]=pinch();panX+=cx-old[1];panY+=cy-old[2]
    setZoom(zoom*d/old[0],cx,cy)
 }else if(pointers.size===1&&zoom>1){panX+=x-ox;panY+=y-oy;draw()}
}
view.onpointerup=e=>{
 if(!pointers.delete(e.pointerId))return
 if(!moved){const i=hit(...targetPt(e));if(i!==null)select(i)}
 view.style.cursor='grab'
}
view.onpointercancel=e=>{pointers.delete(e.pointerId);moved=true}
view.onpointerleave=()=>hover(null)
view.addEventListener('wheel',e=>{
 if(!e.ctrlKey&&!e.metaKey)return
 e.preventDefault();setZoom(zoom*Math.exp(-.008*e.deltaY),...targetPt(e))
},{passive:false})
const rows=lang=>lang==='en'?english:manuscript.map((_,l)=>words.filter(w=>w.line===l+1).map(w=>[w.i,lang==="traces"?w.traces:w.text]))
function reading(lang,annotate=true){
 return rows(lang).map(line=>line.map(([i,value])=>{
   const w=words[i],s=value||w.en
   if(!w.uncertain||!annotate||lang==='traces'||w.lost)return s
   const suffix=s==='M.'?'':s.match(/[.,]$/)?.[0]??''
   return '['+s.slice(0,s.length-suffix.length)+']'+suffix
 }).join(' ').replace(' ?','?')).join('\n')
}
function transcript(){
 $('lines').lang=language;$('lines').replaceChildren()
 const en=language==='en'
 $('scriptTitle').textContent=en?'Translation':'Transcription'
 $('copy').title='Copy '+(en?'translation':'transcription')
 $('copy').setAttribute('aria-label',$('copy').title)
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===language))
 $('traceLabel').hidden=en;$('englishHint').hidden=!en
 $('trace').checked=tracesOnly
 rows(tracesOnly?'traces':language).forEach((line,j)=>{
   const row=document.createElement('div');row.className='line'
   const number=document.createElement('span');number.className='num';number.setAttribute('aria-hidden','true')
   number.textContent=String(j+1).padStart(2,'0')
   const phrase=document.createElement('div');phrase.className='phrase'
   for(const [i,value,companion] of line){
    const w=words[i],text=value||w.en
    const b=document.createElement('button')
    b.type='button';b.dataset.idx=i;if(companion!==undefined)b.dataset.other=companion;b.textContent=text
    b.className='word'+(w.uncertain&&!tracesOnly&&!w.lost?' dotted':'')+(w.lost?' gap':'')+(text==='?'&&en?' punc':'')
    b.setAttribute('aria-label',tracesOnly&&w.lost?'Unreadable passage, line '+w.line:text+(w.uncertain?', uncertain reading':''))
    b.title=tracesOnly&&w.lost?'Unreadable passage':(en?w.hu:w.en)+(w.uncertain?' (uncertain)':'')
    b.onclick=()=>select(i)
    b.onpointerenter=e=>{if(e.pointerType==='mouse')hover(i)}
    b.onpointerleave=()=>hover(null)
    phrase.append(b)
   }
   row.append(number,phrase);$('lines').append(row)
 })
 paint()
}
function paint(){
 const id=selected().i
 for(const el of $$('[data-extra]'))el.classList.toggle('active',Number(el.dataset.extra)+words.length===id)
 for(const el of $$('.word')){
   const on=Number(el.dataset.idx)===id||Number(el.dataset.other)===id;el.classList.toggle('active',on)
   if(extra===null&&(Number(el.dataset.idx)===index||Number(el.dataset.other)===index))el.setAttribute('aria-current','true')
   else el.removeAttribute('aria-current')
 }
 $$('.line').forEach(el=>el.classList.toggle('current',!!el.querySelector('.active')))
 highlight()
}
function hover(i){
 if(playing||i===preview)return
 preview=i;paint()
}
function revealLine(){
 if(!ready||innerWidth>780||innerHeight<550||document.body.classList.contains('enlarged'))return
 const line=document.querySelector('.word.active')
 if(!line)return
 const rect=line.getBoundingClientRect(),viewer=document.querySelector('.viewer').getBoundingClientRect()
 const min=viewer.height+14, max=innerHeight-24
 if(rect.top<min||rect.bottom>max||viewer.top<0){
   const shift=rect.top-(min+Math.max(0,max-min-rect.height)*.4)
   const parent=document.querySelector('main').getBoundingClientRect()
   const limit=parent.bottom-viewer.height-112
   window.scrollBy(0,Math.min(shift,limit))
 }
}
function select(i,auto=false,follow=true){
 if(ready)initial=false
 extra=null
 if(i>=words.length&&mode==='original'&&i<allWords.length&&!auto){
  pause();extra=i;preview=null;toggleMarks(true);ensureVisible();draw();paint();detail()
  $('announcer').textContent='Outside the stamp, '+selected().hu
  return
 }
 if(!auto)pause()
 index=clamp(i,0,words.length-1);preview=null
 if(!marks&&ready)toggleMarks(true)
 ensureVisible();draw();paint();detail();if(follow)revealLine()
 const w=words[index]
 $('position').innerHTML='<strong>'+String(index+1).padStart(2,'0')+'</strong> / '+words.length
 $('timeline').value=index+1;$('timeline').style.setProperty('--p',index/(words.length-1)*100+'%')
 $('timeline').setAttribute('aria-valuetext',(index+1)+' of '+words.length+', '+(tracesOnly?w.traces:w.hu))
 $('back').disabled=index===0;$('next').disabled=index===words.length-1
 $('announcer').textContent='Line '+w.line+', '+(tracesOnly&&w.lost?'unreadable passage':w.hu+(w.uncertain?', uncertain':'')+', '+w.en)
}
function pause(){
 playing=false;clearTimeout(timer);control('play','play','Play word by word')
}
function schedule(){
 clearTimeout(timer)
 timer=setTimeout(()=>{
   if(index>=words.length-1){pause();return}
   select(index+1,true);schedule()
 },(words[index].lost?830:words[index].hu==='?'?700:1450)/rate)
}
function togglePlay(){
 if(playing){pause();return}
 if(!marks)toggleMarks(true)
 if(extra!==null)select(index)
 if(initial||index===words.length-1)select(0)
 playing=true;preview=null;paint();control('play','pause','Pause');schedule()
}
function setSpeed(speed){
 rate=speed;$('speed').textContent=rate+'×'
 for(const b of $$('[data-rate]'))b.setAttribute('aria-pressed',+b.dataset.rate===rate)
 if(playing)schedule()
}
function closeMenus(){
 for(const b of $$('[aria-controls]')){$(b.getAttribute('aria-controls')).hidden=true;b.setAttribute('aria-expanded','false')}
}
for(const b of $$('[aria-controls]')){
 const menu=$(b.getAttribute('aria-controls'))
 b.onclick=()=>{
  const open=menu.hidden;closeMenus();menu.hidden=!open;b.setAttribute('aria-expanded',String(open))
 }
 menu.onclick=()=>{closeMenus();b.focus({preventScroll:true})}
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.drop'))closeMenus()})
document.addEventListener('focusin',e=>{if(!e.target.closest('.drop'))closeMenus()})
for(const b of $$('[data-extra]'))b.onclick=()=>select(words.length+Number(b.dataset.extra))
for(const b of $$('#modes button'))b.onclick=()=>changeMode(b.dataset.mode)
for(const b of $$('[data-plate]'))b.onclick=()=>changeMode(mode,b.dataset.plate)
$('fullPhoto').onclick=()=>changeMode(mode==='original'?'photo':'original')
function setCorrection(on){
 reduce=on
 $('restore').setAttribute('aria-checked',String(on))
 draw()
}
$('restore').onclick=()=>setCorrection(!reduce)
function inspectStamp(corner=false){
 pause()
 changeMode('combined','s')
 setCorrection(true)
 if(!ready)return
 if(corner)select(35,false,false)
 toggleMarks(false)
 if(!corner){setZoom(1);return}
 // Frame the last four lines, leaving both toolbars outside the writing.
 zoom=clamp(Math.min(width/218,(height-120)/123)/baseScale,1,5)
 panX=(origin[0]-303)*zoom*baseScale
 panY=(origin[1]-292)*zoom*baseScale
 draw()
}
for(const id of ['inspectFull','inspectCorner'])$(id).onclick=()=>{
 $('guide').close()
 inspectStamp(id==='inspectCorner')
 $('window').scrollIntoView({block:'center'})
}
function followView(){
 if(location.hash==='#magda'&&ready){
   pause();changeMode('map','merged');setCorrection(true)
   select(1,false,false);toggleMarks(false)
   // Leave both the first line and the descending stroke of g in view.
   const w=selected(),target=width*.77/(w.x2-w.x1)
   zoom=clamp(Math.min(target,(height-110)/63)/baseScale,1,5)
   panX=(origin[0]-(w.x1+w.x2)/2)*zoom*baseScale
   panY=(origin[1]-35)*zoom*baseScale
   draw();return
 }
 if(location.hash==='#ink'){
   pause();changeMode('vector','merged');setZoom(1)
   select(1,false,false);return
 }
 if(location.hash==='#stamp'||location.hash==='#lower-right')inspectStamp(location.hash==='#lower-right')
}
window.addEventListener('hashchange',followView)
for(const b of $$('[data-lang]'))b.onclick=()=>{
 language=b.dataset.lang;tracesOnly=false;preview=null;transcript();detail();revealLine()
}
$('trace').onchange=()=>{tracesOnly=$('trace').checked;preview=null;transcript();detail()}
for(const b of $$('[data-pick]'))b.onclick=()=>{
 language='hu';tracesOnly=false;transcript();changeMode('vector','merged')
 setZoom(1);select(Number(b.dataset.pick),false,false)
 if(ready){
   const w=selected()
   zoom=clamp(width*.73/((w.x2-w.x1)*baseScale),1.25,3.2)
   panX=(origin[0]-(w.x1+w.x2)/2)*zoom*baseScale
   panY=(origin[1]-(w.y1+w.y2)/2)*zoom*baseScale
   draw()
 }
 document.querySelector('main').scrollIntoView({block:innerWidth>780?'center':'start'})
}
for(const [title,href] of sourceLinks){
 const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=title
 $('sources').append(a)
}
for(const b of $$('[data-rate]'))b.onclick=()=>setSpeed(+b.dataset.rate)
$('more').onclick=()=>stepZoom(1.3);$('less').onclick=()=>stepZoom(1/1.3)
$('zoom').onclick=()=>setZoom(1)
$('expand').onclick=toggleExpand
$('showMarks').onclick=()=>{pause();toggleMarks()}
$('play').onclick=togglePlay
$('back').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1)
$('timeline').max=words.length
$('timeline').oninput=e=>select(+e.target.value-1)
$('guideOpen').onclick=()=>{pause();$('guide').showModal()}
$('close').onclick=()=>$('guide').close()
$('guide').onclick=e=>{if(e.target===$('guide')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)e.target.close()}}
let toastTimeout
function notify(message){
 clearTimeout(toastTimeout);$('toast').textContent=message;$('toast').hidden=false
 toastTimeout=setTimeout(()=>$('toast').hidden=true,2400)
}
$('copy').onclick=async()=>{
 const value=reading(tracesOnly?'traces':language)
 try{await navigator.clipboard.writeText(value)}
 catch{
   const tmp=document.createElement('textarea');tmp.value=value;tmp.style='position:fixed;left:0;top:0;opacity:0'
   document.body.append(tmp);tmp.focus();tmp.select()
   const copied=document.execCommand('copy');tmp.remove()
   if(!copied){notify('Copy unavailable. Use Download to save the text.');return}
 }
 notify(language==='hu'?'Transcription copied':'Translation copied')
}
$('exportText').onclick=()=>{
 const file=['Under the Stamp','Hungarian postcard · provisional reading','Square brackets mark tentative readings. In the visible letters, … marks losses and […] stands for a group with no secure reading.','Accents and punctuation are partly editorial. The English follows the sense of the surviving words.','',
 'Magyar',reading('hu'),'','English',reading('en'),'','Visible letters',reading('traces'),'','Elsewhere on the card',...outside.map(w=>w.hu+(w.uncertain?' (?)':'')+' — '+w.note),'','Reading notes',
 ...words.map(w=>'Line '+w.line+' · '+w.hu+' — '+w.note),'','Sources for comparison',...sourceLinks.map(([title,href])=>title+' · '+href)].join('\n')
 const link=document.createElement('a');link.download='under-the-stamp.txt';link.href=URL.createObjectURL(new Blob(['\uFEFF',file],{type:'text/plain;charset=utf-8'}))
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
}
document.onkeydown=e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||$('guide').open)return
 if(e.key==='Escape'){
   if(document.querySelector('.menu:not([hidden])'))closeMenus()
   else if(mode==='original')changeMode('photo')
   else if(document.body.classList.contains('enlarged'))toggleExpand()
   else pause()
   return
 }
 if(e.target.tagName==='INPUT')return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();select(index+(e.key==='ArrowLeft'?-1:1))
   if(e.target.matches('.word'))document.querySelector('.word[aria-current]')?.focus({preventScroll:true})
 }
 if(e.code==='Space'&&!e.target.closest('button:not(.word),a')){e.preventDefault();togglePlay()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
transcript();changeMode('combined');select(1);setSpeed(1)
new ResizeObserver(resize).observe(view)
photo.onload=()=>{
 combine();ready=true;resize()
 $('inspectFull').disabled=$('inspectCorner').disabled=false
 $('exportInk').disabled=$('exportSheet').disabled=false
 followView()
 if('IntersectionObserver' in window){
   const obs=new IntersectionObserver(entries=>{
     if(entries.some(e=>e.isIntersecting)){samplePairs();obs.disconnect()}
   },{rootMargin:'240px'})
   obs.observe($('examples'))
 }else samplePairs()
}
photo.onerror=()=>notify('The photo could not load. Refresh to try again.')
photo.src='postcard.webp'
