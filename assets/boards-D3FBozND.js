import"./webgl-CSmDKQi6.js";import{G as A}from"./GLTFLoader-BxIvaIfD.js";import{r as D,M as S,s as V,c as Y}from"./raster-COphypaR.js";import{m as M}from"./index-DdTRvEC_.js";import{a as y,M as P,an as B,ek as C,al as F,dd as z,cz as I,ak as W,dn as X}from"./three-core-B1yXBk91.js";import"./index-DGfGVSj5.js";const k=["esp32","sw6224s","lipo"];async function E(n){const{scene:u}=await new A().setMeshoptDecoder(S).parseAsync(n,"");u.updateMatrixWorld(!0);const s={};for(const r of k){const d=u.getObjectByName(r);if(!d||d.userData.piece!==r)throw new Error("Componente ausente "+r);const c=[],v=[],a=[],i=[],l=[],x=[];if(d.traverse(f=>{if(!(f instanceof B)||!(f.material instanceof C))return;const m=f.material,p=f.geometry;p.applyMatrix4(f.matrixWorld);const e=p.attributes,b=c.length/3,o=["Silk","Blindagem","LCD"].includes(m.name),h=m.color.clone().convertLinearToSRGB();if(o&&!e.uv)throw new Error("Atlas UV ausente");for(let t=0;t<e.position.count;t++)c.push(e.position.getX(t)*1e3,e.position.getY(t)*1e3,e.position.getZ(t)*1e3),v.push(e.normal.getX(t),e.normal.getY(t),e.normal.getZ(t)),a.push(o?e.uv.getX(t):.98,o?e.uv.getY(t):.98),i.push(h.r,h.g,h.b),l.push(m.roughness,m.metalness,m.name==="LCD"?1:0);for(const t of p.index.array)x.push(t+b);p.dispose(),m.dispose()}),!x.length)throw new Error("Malha inválida");const g=s[r]=new F;for(const[f,m]of Object.entries({position:c,normal:v,uv:a,albedo:i,properties:l}))g.setAttribute(f,new z(m,f==="uv"?2:3));g.setAttribute("color",new z(i,3)),g.setIndex(x),g.computeBoundingSphere()}return s}const G=`
attribute vec3 albedo,properties;
varying vec3 N,V,base,finish;
varying vec2 coords;
void main(){
 vec3 pos=(modelMatrix*vec4(position,1.)).xyz;
 N=normalize(mat3(modelMatrix)*normal);
 V=cameraPosition-pos;
 base=albedo;
 finish=properties;
 coords=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,L=`
uniform sampler2D silk;
varying vec3 N,V,base,finish;
varying vec2 coords;
vec3 softbox(vec3 n,vec3 v,vec3 l,vec3 f0,float rough){
 vec3 h=normalize(l+v);
 float nh=max(dot(n,h),0.);
 float nl=max(dot(n,l),0.);
 float nv=max(dot(n,v),.001);
 float a=rough*rough;
 float d=nh*nh*(a*a-1.)+1.;
 float k=(rough+1.)*(rough+1.)*.125;
 vec3 f=f0+(1.-f0)*pow(1.-clamp(dot(v,h),0.,1.),5.);
 return f*(a*a*nl)/(12.566*d*d*mix(nv,1.,k)*mix(nl,1.,k));
}
void main(){
 vec3 n=normalize(N),v=normalize(V);
 vec3 light=normalize(vec3(-.44,.69,.85)),edge=normalize(vec3(.92,.47,.14));
 vec3 tint=pow(texture2D(silk,coords).rgb*base,vec3(2.2));
 vec3 refl=reflect(-v,n);
 float metal=finish.y;
 vec3 f0=mix(vec3(.036),tint,metal);
 float r=finish.x;
 float diff=.4+.61*max(0.,dot(n,light))+.29*max(0.,dot(n,edge));
 float strip=smoothstep(.62,.98,abs(dot(refl,normalize(vec3(.12,.86,.48)))));
 float rim=pow(1.-clamp(dot(n,v),0.,1.),4.);
 vec3 c=tint*(diff*(1.-metal)+metal*(.43+.31*refl.y+.38*strip))+
    .46*softbox(n,v,light,f0,r+.16)+vec3(.17,.22,.32)*softbox(n,v,edge,f0,r+.1)+
    vec3(.28,.34,.46)*rim*(.22+metal);
 if(finish.z>.5)c+=tint*.67;
 gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}`;async function H(){const n=new Image;n.src=M("serigrafia.webp");const[u]=await Promise.all([fetch(M("eletronica.glb")).then(a=>{if(!a.ok)throw new Error(String(a.status));return a.arrayBuffer()}).then(E),n.decode()]),s=V(n.naturalWidth,n.naturalHeight);Y(s).drawImage(n,0,0);const r=new I(s.canvas);r.flipY=!1;const d=new W({uniforms:{silk:{value:r}},vertexShader:G,fragmentShader:L}),c=new X,v=k.map((a,i)=>{const l=new B(u[a],d);return l.name=a,l.rotation.y=[Math.PI/2,Math.PI,Math.PI/2][i],l.position.y=[24,0,-23][i],c.add(l),l});return{group:c,meshes:v,models:u,paper:s,dispose(){c.removeFromParent();for(const a of Object.values(u))a.dispose();d.dispose(),r.dispose(),s.pixels=void 0}}}function R(n,u){const s=new y,r=new y,d=new y(-.44,.69,.85).normalize(),c=n.meshes.map(i=>({geo:i.geometry.clone(),layer:"fixed",tex:n.paper,lit:!0,finish:new Float32Array})),v=D(u,c,!0),a=new P;return{render(i,l,x){n.group.updateMatrixWorld(!0);const g=c.filter((f,m)=>{const p=n.meshes[m];if(!p.visible)return!1;const e=p.geometry.attributes,b=f.geo.attributes;for(let o=0;o<e.position.count;o++){s.fromBufferAttribute(e.position,o).applyMatrix4(p.matrixWorld),r.fromBufferAttribute(e.normal,o).transformDirection(p.matrixWorld);const h=e.properties.getY(o),t=.58+.47*Math.max(0,r.dot(d))+.11*r.y,w=(.09+.42*h)*Math.max(0,r.dot(d))**16+.08*h;b.position.setXYZ(o,s.x,s.y,s.z),b.color.setXYZ(o,t*e.albedo.getX(o)+w,t*e.albedo.getY(o)+w,t*e.albedo.getZ(o)+w)}return!0});v.render(i,a,0,l,x,g)},dispose(){c.forEach(i=>i.geo.dispose()),v.dispose()}}}export{R as boardCanvas,L as boardFragment,G as boardVertex,E as decodeBoards,H as loadBoards,k as pieces};
