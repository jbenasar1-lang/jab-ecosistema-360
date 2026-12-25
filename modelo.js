'use strict';
// Parametric ribbed torus. Face lighting is evaluated in camera coordinates.
function openModel(){
 const palette={Aqua:[20,202,187],Azul:[37,145,253],Naranja:[238,115,48],Rosa:[246,104,157]};
 show('Explorá la forma','<div class="stack"><div class="canvasBox"><canvas tabindex="0" aria-label="Escultura 3D. Arrastrá o usá las flechas del teclado para girarla."></canvas></div><div class="switches"><div class="choice">'+Object.entries(palette).map(([name,c],i)=>'<label class="swatch" title="'+name+'"><input type="radio" aria-label="'+name+'" name="color3d" value="'+name+'" '+(i?'':'checked')+'><span style="--c:rgb('+c.join(',')+')"></span></label>').join('')+'</div><button class="plain" id="spin"></button></div><p class="note">Arrastrá la pieza para girarla. Es un modelo de muestra con colores orientativos.</p><a class="btn solid" href="3d360/index.html">Visitar 3D360</a></div>');
 const canvas=$('canvas'),ctx=canvas.getContext('2d'),{PI,sin,cos,hypot}=Math;
 let a=.62,b=-.35,spin=!matchMedia('(prefers-reduced-motion: reduce)').matches,color=palette.Aqua,drag=null,frame,prev=0;
 const nu=160,nv=44,verts=[],faces=[],mapped=[];
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
  const u=i*2*PI/nu,v=j*2*PI/nv,r=.47+.058*cos(20*u-5*v)+.024*sin(3*v+6*u),R=.99+.055*cos(3*u),w=v+u*1.5;
  const x=r*cos(w),z=r*sin(w),q=R+x*cos(u*1.5)+z*sin(u*1.5),t=q*cos(u),h=q*sin(u),s=-x*sin(u*1.5)+z*cos(u*1.5)+.13*sin(2*u);
  verts.push([t,h,s]);mapped.push([0,0,0]);
  const k=i*nv+j,l=(i+1)%nu*nv+j,m=(i+1)%nu*nv+(j+1)%nv,n=i*nv+(j+1)%nv;
  faces.push([k,l,m,n,0]);
 }
 function draw(){
  let w=Math.floor(canvas.clientWidth*Math.min(devicePixelRatio,2));if(!w)return;
  if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w/1.2)}
  const H=canvas.height,scale=H*.302;
  ctx.clearRect(0,0,w,H);
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
  for(let i=0;i<verts.length;i++){
   const [x,y,z]=verts[i],v=mapped[i],k=y*ca-z*sa,p=y*sa+z*ca;
   v[0]=x*cb+p*sb;v[1]=k;v[2]=p*cb-x*sb;
  }
  for(const f of faces)f[4]=mapped[f[0]][2]+mapped[f[1]][2]+mapped[f[2]][2]+mapped[f[3]][2];
  faces.sort((x,y)=>x[4]-y[4]);
  ctx.lineWidth=1.12;ctx.lineJoin='round';
  for(const [i,j,k,l] of faces){
   const p=mapped[i],q=mapped[j],r=mapped[k],s=mapped[l],X=r[0]-p[0],Y=r[1]-p[1],Z=r[2]-p[2],dx=s[0]-q[0],dy=s[1]-q[1],dz=s[2]-q[2];
   let nx=Y*dz-Z*dy,ny=Z*dx-X*dz,nz=X*dy-Y*dx;
   if(nz<0)continue;
   const len=hypot(nx,ny,nz)||1;nx/=len;ny/=len;nz/=len;
   const light=.19+.82*Math.max(0,-.44*nx-.72*ny+.54*nz)+.27*Math.max(0,nx-.45*ny);
   const hi=90*Math.pow(Math.max(0,-.25*nx-.41*ny+.877*nz),24)+22*(1-nz)**4;
   ctx.fillStyle=ctx.strokeStyle='rgb('+color.map(c=>Math.min(255,Math.round(c*light+hi))).join(',')+')';
   ctx.beginPath();for(const v of [p,q,r,s])ctx.lineTo(w*.5+scale*v[0],H*.5+scale*v[1]);ctx.closePath();ctx.fill();ctx.stroke();
  }
 }
 const btn=$('#spin');
 function state(){btn.textContent=spin?'Pausar giro':'Activar giro'}
 function play(t){if(!spin)return;if(t-prev>=34){b+=.012;draw();prev=t}frame=requestAnimationFrame(play)}
 btn.onclick=()=>{spin=!spin;state();cancelAnimationFrame(frame);if(spin)frame=requestAnimationFrame(play)};
 canvas.onpointerdown=e=>{drag=e;canvas.setPointerCapture(e.pointerId);spin=false;state()};
 canvas.onpointermove=e=>{if(!drag)return;b+=(e.clientX-drag.clientX)*.012;a-=(e.clientY-drag.clientY)*.012;drag=e;draw()};
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
 canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();spin=false;state();a+=e.key==='ArrowUp'?.15:e.key==='ArrowDown'?-.15:0;b+=e.key==='ArrowRight'?.15:e.key==='ArrowLeft'?-.15:0;draw()};
 $$('[name=color3d]').forEach(el=>el.onchange=()=>{color=palette[el.value];draw()});
 state();draw();if(spin)frame=requestAnimationFrame(play);window.addEventListener('resize',draw);
 reset=()=>{spin=false;cancelAnimationFrame(frame);window.removeEventListener('resize',draw)};
}
