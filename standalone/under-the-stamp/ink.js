'use strict'
// Local blue excess and local absorption. Measure before display contrast.
function separate(card,stamp){
 const W=410,H=360,N=W*H,F=()=>new Float32Array(N)
 const ramp=(v,a,b)=>{let t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)}
 function average(src,r){
  const mid=F(),out=F()
  for(let i=0;i<H;i++){
    let sum=0
    for(let j=-r;j<W;j++){
      if(j+r<W)sum+=src[i*W+j+r]
      if(j>r)sum-=src[i*W+j-r-1]
      if(j>=0)mid[i*W+j]=sum/(1+Math.min(r,j)+Math.min(r,W-1-j))
    }
  }
  for(let i=0;i<W;i++){
    let sum=0
    for(let j=-r;j<H;j++){
      if(j+r<H)sum+=mid[(j+r)*W+i]
      if(j>r)sum-=mid[(j-r-1)*W+i]
      if(j>=0)out[j*W+i]=sum/(1+Math.min(r,j)+Math.min(r,H-1-j))
    }
  }
  return out
 }
 function surface(data,onStamp){
  const R=F(),B=F(),mask=F()
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
    let r,g,b
    if(!onStamp){
      r=data[i*4];g=data[i*4+1];b=data[i*4+2]
      mask[i]=ramp(x,3,10)*ramp(y,1,9)*ramp(x,407,400)*ramp(y,355,345)
    }else{
      const [u,v]=stampAt(x+.5,y+.5)
      const curl=ramp(u+.19*(v-55),103,122)
      const left=Math.max(curl,ramp(v-.16*(u-60),98,114))
      mask[i]=left*ramp(u,25,36)*ramp(v,21,31)*ramp(v,332,323)*ramp(u,401,388)
      const a=Math.floor(u-.5),d=Math.floor(v-.5),p=u-.5-a,q=v-.5-d
      const sample=j=>{
         const k=(d*450+a)*4+j
         return (1-q)*((1-p)*data[k]+p*data[k+4])+q*((1-p)*data[k+1800]+p*data[k+1804])
      }
      r=sample(0);g=sample(1);b=sample(2)
    }
    R[i]=r
    B[i]=(b-.73*r-.27*g)*226/(.67*r+.33*b+34)
  }
  // Exclude blue and very dark pixels from the estimate of the paper.
  const count=F(),rw=F(),bw=F(),out=F()
  for(let i=0;i<N;i++){
    const w=mask[i]*ramp(R[i],onStamp?155:127,onStamp?235:204)*ramp(B[i],onStamp?41:20,onStamp?0:-14)
    count[i]=w;rw[i]=R[i]*w;bw[i]=B[i]*w
  }
  const support=average(B,1),countM=average(count,11),paperR=average(rw,11),paperB=average(bw,11)
  for(let i=0;i<N;i++){
    const weight=countM[i]+.09
    const off=(paperB[i]+.09*(onStamp?-4:-18))/weight
    const red=(paperR[i]+.09*(onStamp?234:220))/weight
    const blue=B[i]-off,dark=red-R[i]
    const gate=ramp(B[i],onStamp?-9:-14,onStamp?27:8)*ramp(Math.max(B[i],support[i]),0,onStamp?8:4)
    out[i]=mask[i]*gate*Math.max(0,(.57*blue+.43*dark-(onStamp?9:6))/(onStamp?92:82))
  }
  return out
 }
 const C=surface(card,false),S=surface(stamp,true)
 const inner=average(S,6),outer=average(inner,5)
 const input=S.map((v,i)=>Math.max(0,v-.47*outer[i]))
 const res=reduceSmear(input)
 const sm=average(res,1),bs=average(res,4),cm=average(C,1),bc=average(cm,5)
 let clean=F(),both=F(),c=F()
 for(let i=0;i<N;i++){
    c[i]=Math.max(0,.43*C[i]+.57*cm[i]-.32*bc[i])
    clean[i]=Math.max(0,.33*res[i]+.67*sm[i]+.22*(res[i]-bs[i]))
    const a=c[i],b=clean[i]*(1-.85*ramp(bc[i],.016,.176))
    both[i]=Math.max(a,b)+.22*Math.min(a,b)
 }
 return {C,S,res,clean,both,c}
}

// Follow subpixel level sets. A node is a crossing on a particular grid
// edge. In a saddle cell the bilinear interpolant decides the two pairs.
// The only geometry removed is at subpixel scale. Holes remain holes.
function contours(f,level,minimum){
 const W=410,H=360,edges=new Map(),xy=new Map()
 function cross(a,b,key,x,y,u,v){
   if(!xy.has(key)){
     const t=(level-a)/(b-a)
     xy.set(key,[x+t*u+.5,y+t*v+.5])
   }
   return key
 }
 function pair(p,q){
   for(const [a,b] of [[p,q],[q,p]]){
     const list=edges.get(a)
     if(list)list.push(b)
     else edges.set(a,[b])
   }
 }
 for(let y=0;y<H-1;y++)for(let x=0,i=y*W;x<W-1;x++,i++){
   const a=f[i],b=f[i+1],c=f[i+1+W],d=f[i+W]
   const A=a>=level,B=b>=level,C=c>=level,D=d>=level
   if(A===B&&B===C&&C===D)continue
   const hits=[]
   if(A!==B)hits.push(cross(a,b,2*i,x,y,1,0))
   if(B!==C)hits.push(cross(b,c,2*i+3,x+1,y,0,1))
   if(C!==D)hits.push(cross(d,c,2*(i+W),x,y+1,1,0))
   if(D!==A)hits.push(cross(a,d,2*i+1,x,y,0,1))
   if(hits.length===2)pair(...hits)
   else if((a-level)*(c-level)>(b-level)*(d-level)){
     pair(hits[0],hits[1]);pair(hits[2],hits[3])
   }else{pair(hits[0],hits[3]);pair(hits[1],hits[2])}
 }
 let path=''
 for(const start of edges.keys()){
   const pts=[]
   let prev=-1,i=start
   do{
     const p=xy.get(i),list=edges.get(i)
     if(!list||list.length!==2)break
     edges.delete(i)
     pts.push(p)
     const next=list[0]===prev?list[1]:list[0]
     prev=i;i=next
   }while(i!==start)
   if(i!==start||pts.length<3){edges.delete(start);continue}
   let area=0
   for(let j=0,k=pts.length-1;j<pts.length;k=j++){
     area+=pts[j][0]*pts[k][1]-pts[k][0]*pts[j][1]
   }
   if(Math.abs(area)<2*minimum)continue
   // A quadratic arc at each sample rounds off grid corners without
   // ever jumping across an empty interval or connecting two components.
   const n=pts.length,first=pts[0],last=pts[n-1]
   const fmt=(x,y)=>(Math.round(x*10)/10)+' '+(Math.round(y*10)/10)
   let segment='M'+fmt((last[0]+first[0])/2,(last[1]+first[1])/2)+'Q'
   for(let j=0;j<n;j++){
     const [x,y]=pts[j],[u,v]=pts[(j+1)%n]
     segment+=fmt(x,y)+' '+fmt((x+u)/2,(y+v)/2)+' '
   }
   path+=segment+'Z'
 }
 return path
}
function vectorize(field){
 // Zero the outer margin so that clipped strokes close at the viewport.
 const safe=field.slice()
 for(let i=0;i<safe.length;i++)if(i<410||i>=safe.length-410||i%410===0||i%410===409)safe[i]=0
 return {light:contours(safe,.137,1.03),dark:contours(safe,.467,.65)}
}

const inkLayers={c:'Card',merged:'Both surfaces',s:'Stamp'}
const svgSafe=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const inkTrace='<path fill="#8b9db8" fill-rule="evenodd" id="faint-ink" d="'
const inkCore='<path fill="#18396c" fill-rule="evenodd" id="strong-ink" d="'
function inkPaths(v,faint){
 return (faint?inkTrace+v.light+'"/>':'')+inkCore+v.dark+'"/>'
}
function inkSheet(v,which='merged',faint=true){
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1230" height="1080" viewBox="0 0 410 360"><title>Under the Stamp · '+inkLayers[which]+'</title><desc>Blue ink estimated from local colour contrast. '+(which==='c'?'Card only. ':'The stamp trace uses a correction for displaced impressions. ')+(faint?'Lighter paths include weak marks. ':'Low contrast marks are hidden. ')+'No lettering has been supplied.</desc>'+inkPaths(v,faint)+'</svg>'
}
function transcriptionSheet(v){
 // The writing remains in one coordinate frame. Text is an independent
 // layer. The rows stay in manuscript order, including the wrapped '?'.
 const out=['<svg xmlns="http://www.w3.org/2000/svg" width="1640" height="1190" viewBox="0 0 1640 1190" lang="en">',
  '<title>Under the Stamp · Hungarian transcription</title><desc>Ink contours on the left, suggested readings and surviving letter groups on the right. Brackets indicate uncertainty. Hover over the handwriting for a reading note.</desc>',
  '<style>text{font-family:Arial,Helvetica,sans-serif;fill:#183456}.title,.proposal{font-family:Georgia,"DejaVu Serif",serif}.title{font-size:52px}.proposal{font-size:24px}.cap{font-size:16px;font-weight:bold;letter-spacing:2px}.trace{font-size:17px;fill:#526680}.num{font-size:16px;fill:#64748b;font-variant-numeric:tabular-nums}.token rect{fill:#ffd355;fill-opacity:0}.token:hover rect{fill-opacity:.29}.token:hover .proposal{fill:#18396c}.spec{fill:#815525}.small{font-size:19px}.note{font-size:18px;fill:#465b73}</style>',
  '<rect width="1640" height="1190" fill="#fcfaf5"/>',
  '<text class="title" x="56" y="74">Under the Stamp</text>',
  '<text class="cap" x="1582" y="62" text-anchor="end">HUNGARIAN POSTCARD  /  13 LINES</text>',
  '<path stroke="#bbc7d3" d="M56 108H1584M1005 132V979M56 997H1584"/>',
  '<text class="cap" x="56" y="150">CARD + CORRECTED STAMP</text>',
  '<text class="cap" x="1041" y="150">READING</text><text class="trace" x="1580" y="150" text-anchor="end">Visible letters below each line</text>',
  '<g transform="translate(54 174) scale(2.24)" id="ink">'+inkPaths(v,true)+'</g>',
  '<g id="transcription" lang="hu">']
 for(let j=0;j<13;j++){
    const line=words.filter(w=>w.line===j+1),y=207+j*61
    if(j)out.push('<path stroke="#dae0e4" d="M1037 '+(y-31)+'H1584"/>')
    out.push('<text class="num" x="1040" y="'+y+'">'+String(j+1).padStart(2,'0')+'</text>')
    const labels=line.map(w=>{
      if(!w.uncertain||w.lost)return svgSafe(w.text)
      const p=w.hu==='M.'?'':w.text.match(/[.,]$/)?.[0]??''
      return '<tspan class="spec">['+svgSafe(w.text.slice(0,w.text.length-p.length))+']</tspan>'+p
    })
    out.push('<text x="1082" y="'+y+'" class="proposal">'+labels.join(' ')+'</text>')
    for(const w of line){
      out.push('<g id="word-'+(w.i+1)+'" class="token"><title>'+svgSafe(w.text+' · '+w.note)+'</title><rect x="'+(54+2.24*w.x1)+'" y="'+(174+2.24*w.y1)+'" width="'+(2.24*(w.x2-w.x1))+'" height="'+(2.24*(w.y2-w.y1))+'" rx="3"/></g>')
    }
    out.push('<text class="trace" x="1082" y="'+(y+22)+'">'+svgSafe(line.map(w=>w.traces).join(' '))+'</text>')
 }
 out.push('</g>',
  '<circle cx="64" cy="1035" r="7" fill="#18396c"/><text class="small" x="83" y="1042">Strong ink</text><circle cx="219" cy="1035" r="7" fill="#8b9db8"/><text class="small" x="238" y="1042">Faint ink</text>',
  '<text class="small" x="435" y="1042">[word]   Proposed reading</text><text class="small" x="785" y="1042">…   Missing letters</text><text class="small" x="1080" y="1042">[…]   Unresolved passage</text>',
  '<text class="note" x="56" y="1090">Blue contrast is measured against nearby paper. The second impression on the stamp is reduced before tracing. Faint outlines may include paper texture.</text>',
  '<text class="note" x="56" y="1122">The M on line 11 and the name that follows are uncertain. Line 12 may also read szerettél-e. Accents and punctuation are partly editorial.</text>',
  '<text class="trace" x="56" y="1162">The paths contain no added letters. Hover over the handwriting to see the proposed word and its reading note.</text>',
  '</svg>')
 return out.join('\n')
}
