import"./webgl-CSmDKQi6.js";import{cz as $,cV as J,a6 as K,a as C,ak as V,dA as Q,M as X,an as Z}from"./three-core-B1yXBk91.js";import{G as ee}from"./GLTFLoader-BxIvaIfD.js";import{m as W}from"./index-DdTRvEC_.js";const te=["front","left","back","right","top"],_=te.flatMap((t,e)=>Array.from({length:64},(o,a)=>{const c=a%8,n=Math.floor(a/8),r=(c-3.5)/4,s=(3.5-n)/4,[l,d,f]=[[r,s,1],[-1,s,r],[-r,s,-1],[1,s,-r],[r,1,-s]][e];return{x:l,y:d,z:f,col:c,row:n,face:t,index:e*64+a}}));function U({x:t,y:e,z:o},a,c,n){const r=.65*Math.sin(2.25*t+1.9*e+1.45*o+a)+.35*Math.cos(2.2*e-1.65*o+a*.72);switch(c){case"aurora":return 248+r*68;case"sunset":return 358+r*44;case"ocean":return 190+r*33;case"mono":return n}}function q(t){const[e,o,a]=[1,3,5].map(r=>parseInt(t.slice(r,r+2),16)),c=Math.max(e,o,a),n=c-Math.min(e,o,a);return n===0?0:60*(c===e?(o-a)/n%6:c===o?(a-e)/n+2:(e-o)/n+4)}function pe(t,e,o){return t==="cubo"?o:(t==="desk"||t==="free")&&e==="cubo"}const E=(t,e)=>Math.round(255*Math.min(1,Math.max(0,Math.abs((t+e)%6-3)-1)));function ve(t){const e=new $(t);e.flipY=!1;const o=new Uint8Array(320*4),a=new J(o,8,40);a.minFilter=a.magFilter=K,a.generateMipmaps=!1;const c=Array.from({length:4},()=>new C),n={value:0};let r=-1,s=NaN,l="",d="",f=!1;function z(v,P){const{mode:y,brightness:m,color:M,docked:h=!1}=P,w=m&&(h||y!=="mono")?v:0;if(r===m&&(m===0||w===s&&y===l&&M===d&&f===h))return!1;r=m,s=w,l=y,d=M,f=h;for(const A of c)A.set(0,0,0);if(n.value=m>0?1:0,!m)o.fill(0);else{const A=q(M),x=y==="mono"&&!h?Number.parseInt(M.slice(1),16):null;for(const R of _){const{x:D,y:k,z:T,index:B}=R,L=((h?220+D*72-T*50-k*95+w*67:U(R,w,y,A))%360+360)%360/60,G=m/100*(h?.2+.8*((Math.cos(D*3.6-k*3.4+T*2.7+w*2.5)+1)*.5)**1.2:1),p=B*4;if(o[p]=x===null?E(L,0):x>>16,o[p+1]=x===null?E(L,4):x>>8&255,o[p+2]=x===null?E(L,2):x&255,o[p+3]=Math.round(255*G),B<256){const I=c[B>>6],j=G*(1-k*.86)/16320;I.x+=o[p]*j,I.y+=o[p+1]*j,I.z+=o[p+2]*j}}}return a.needsUpdate=!0,!0}function g(v,P){return{uMap:{value:e},uLeds:{value:a},uSide:{value:v},uShade:{value:P},uOn:n}}return{pcb:e,data:a,flux:c,light:n,update:z,uniforms:g,dispose(){e.dispose(),a.dispose()}}}const oe=`
uniform highp sampler2D uLeds;
vec4 emitter(vec2 cell,int side){
  return texelFetch(uLeds,ivec2(clamp(floor(cell),vec2(0.),vec2(7.)))+ivec2(0,side*8),0);
}
vec2 grid(vec2 uv){return (uv-.5)*vec2(8.,1./.1275)+4.;}
`,H=oe+`
uniform sampler2D uMap;
uniform int uSide;
uniform float uShade;
uniform float uOn;
vec3 panelColor(vec2 uv){
  vec3 base=texture2D(uMap,uv).rgb;
  if(uOn<.5)return mix(vec3(.031,.035,.047),base,uShade);
  vec2 cell=grid(uv);
  vec4 led=emitter(cell,uSide);
  vec2 p=abs(fract(cell)-.5);
  float d=length(p);
  float aa=clamp(.52*max(fwidth(cell.x),fwidth(cell.y)),.009,.22);
  float lens=1.-smoothstep(.201-aa,.201+aa,d);
  float body=1.-smoothstep(.062-aa,.062+aa,length(max(p-.227,0.)));
  float glow=exp2(-10.*d*d);
  vec3 c=led.rgb;
  vec3 diff=mix(base,c,.48*glow);
  diff=mix(diff,c*.86+base*.18,body*.94);
  diff=mix(diff,mix(c,vec3(1.),.16+.83*exp2(-72.*d*d)),lens);
  return mix(base,diff+.19*c*glow,led.a);
}`;function he(t,e=!1){return new V({uniforms:t,vertexShader:`varying vec2 coords;
  void main(){coords=vec2(uv.x,${e?"1.-uv.y":"uv.y"});gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:H+`
  varying vec2 coords;
  void main(){gl_FragColor=vec4(panelColor(coords),1.);}`})}async function ae(t){const{scene:e}=await new ee().parseAsync(t,""),o=e.getObjectByName("WS2812B");if(!(o instanceof Z))throw Error("WS2812B");o.updateWorldMatrix(!0,!1);const a=o.geometry;return a.applyMatrix4(o.matrixWorld),o.material.dispose(),a}async function xe(){try{const t=await fetch(W("pixel.glb"),{signal:AbortSignal.timeout?.(6e3)});if(!t.ok)throw Error(String(t.status));return await ae(await t.arrayBuffer())}catch{return null}}function ne(t,e,o,a){const c=new V({uniforms:{...e,invSize:{value:[1/o,-1/a]}},vertexShader:`
    uniform vec2 invSize;
    varying vec2 coords;
    varying float shade;
    varying float glint;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);
      vec3 world=(modelMatrix*p).xyz;
      vec3 n=normalize(mat3(modelMatrix)*normal);
      vec3 eye=normalize(cameraPosition-world);
      // Sample just inside vertical edges, avoiding the black PCB on a white wall.
      coords=vec2(.5)+(p.xy-(instanceMatrix*vec4(normal.xy*.137,0.,0.)).xy)*invSize;
      float diffuse=max(0.,dot(n,normalize(vec3(-.47,.74,.5))));
      shade=mix(.48+.46*diffuse,1.,max(0.,normal.z));
      vec3 r=reflect(-eye,n);
      glint=(.035+.16*step(2.49,abs(position.x)))*pow(max(0.,dot(r,normalize(vec3(.7,.44,.64)))),12.);
      gl_Position=projectionMatrix*modelViewMatrix*p;
    }`,fragmentShader:H+`
    varying vec2 coords;
    varying float shade;
    varying float glint;
    void main(){
      gl_FragColor=vec4(panelColor(coords)*shade+vec3(glint),1.);
    }`}),n=new Q(t,c,64);for(let r=0;r<64;r++){const s=new X().makeScale(o/65.88,a/67.08,o/65.88);s.setPosition(((r%8+.5)/8-.5)*o,(3.5-Math.floor(r/8))*.1275*a,0),n.setMatrixAt(r,s)}return n.name="64 × WS2812B",n}function be(t,e,o){const a=o.getAttribute("position"),c=g=>new C().fromBufferAttribute(a,g),n=c(1).sub(c(0)),r=c(0).sub(c(2)),s=ne(t,e,n.length(),r.length()),l=n.clone().cross(r).normalize(),d=c(1).add(c(2)).multiplyScalar(.5);s.matrixAutoUpdate=!1,s.matrix.makeBasis(n.normalize(),r.normalize(),l).setPosition(d);const f=new C,z=new C;return{detail:s,update(g,v){f.copy(d).applyMatrix4(v).sub(g),s.visible=f.lengthSq()<12100&&z.copy(l).transformDirection(v).dot(f)<0}}}function S(t,e=t){const o=document.createElement("canvas");return o.width=t,o.height=e,o.getContext("2d")}function i(t,e,o,a,c,n,r){t.fillStyle=r,t.beginPath(),t.roundRect(e,o,a,c,n),t.fill()}function u(t,e,o,a,c){t.fillStyle=c,t.beginPath(),t.arc(e,o,a,0,Math.PI*2),t.fill()}function re(t,e,o=1){const a=t.createLinearGradient(0,0,t.canvas.width,t.canvas.height*o);return e.forEach((c,n)=>a.addColorStop(n/(e.length-1),c)),a}function ce(t,e,o){u(t,e,o,8,"#060613"),u(t,e,o,5,"#5d6078"),u(t,e,o,3,"#151422"),i(t,e-3,o-1,6,2,0,"#03030a")}const b=S(1024),N=S(768);for(const t of[b,N])i(t,0,0,t.canvas.width,t.canvas.height,0,"#1c1c20");for(let t=0;t<8;t++)for(let e=0;e<8;e++){const o=128*(e+.5),a=1024*(.5+(t-3.5)*.1275);i(b,o-38,a-38,76,76,3,"#d0cec9"),u(b,o,a,28,"#b6b4ae")}async function Y(t,e){const o=new Image;o.src=W(e);try{await o.decode(),t.drawImage(o,0,0,t.canvas.width,t.canvas.height)}catch{console.warn("Placa simplificada em uso",e)}}const ge=b.canvas,se=Y(b,"matriz-frente.webp");let O;function ye(){return O??=Y(N,"matriz-verso.webp"),Promise.all([se,O])}const F=new Map;function ie(t){const e=(Math.round(t/3)*3+360)%360;if(F.has(e))return F.get(e);const o=S(146),a=(r,s=1)=>"hsla("+e+",100%,"+r+"%,"+s+")",c=o.createRadialGradient(73,73,2,73,73,73);c.addColorStop(0,a(52,.98)),c.addColorStop(.32,a(52,.7)),c.addColorStop(.55,a(51,.25)),c.addColorStop(1,a(50,0)),u(o,73,73,73,c),i(o,49,49,48,48,7,a(65,.77)),i(o,51,51,44,44,6,a(54,.68));const n=o.createRadialGradient(72,71,0,73,73,18);return n.addColorStop(0,a(99)),n.addColorStop(.45,a(92)),n.addColorStop(.78,a(76)),n.addColorStop(.91,a(65)),n.addColorStop(1,a(57)),u(o,73,73,18,n),i(o,55,50,34,1.7,1,a(93,.6)),F.set(e,o.canvas),o.canvas}function we(){const t=S(640);return{canvas:t.canvas,paint:(e,o,a)=>{if(t.globalCompositeOperation="source-over",t.globalAlpha=1,t.clearRect(0,0,640,640),t.drawImage(b.canvas,0,0,640,640),a.brightness<=0)return;const c=q(a.color);t.globalAlpha=a.brightness/100;for(let n=e*64;n<(e+1)*64;n++){const r=_[n],s=U(r,o,a.mode,c);if(a.docked){const d=Math.cos(r.x*3.6-r.y*3.4+r.z*2.7+o*2.5);t.globalAlpha=a.brightness/100*(.2+.8*((d+1)/2)**1.2)}const l=a.docked?(220+r.x*72-r.z*50-r.y*95+o*67)%360:s;t.drawImage(ie(l),40+80*r.col-73,320+(r.row-3.5)*.1275*640-73)}}}}function Se(t){if(t==="pcb")return N.canvas;const e=S(480,300),o=t==="LiPo",a=t==="USB";if(i(e,0,0,480,300,10,re(e,o?["#d4d4e3","#6b7489","#dedcef","#747489"]:a?["#363548","#0d0d19"]:["#175257","#0c222d","#1a5052"])),a){for(let n=0;n<13;n++)i(e,96+n*24,54,10,105,5,"#090916");i(e,135,197,110,46,14,"#a2a5b6"),i(e,140,202,100,36,12,"#070712"),i(e,279,182,88,70,7,"#090912"),i(e,286,187,43,60,6,"#353549")}else if(o)i(e,0,0,38,300,3,"#d79813"),i(e,447,0,33,300,3,"#d79813"),e.fillStyle="#1d1f2b",e.font="bold 36px monospace",e.fillText("LiPo  3.7 V",86,134),e.font="26px monospace",e.fillText("2000 mAh",86,184);else{for(let n=0;n<22;n++)for(const r of[24,276])u(e,41+n*19,r,7,"#b9954b"),u(e,41+n*19,r,4,"#060705"),i(e,40+n*19,Math.min(r,147),2,126,0,"#45817f55");i(e,72,64,218,172,7,t==="ESP32"?"#bbc0d1":"#13131e"),e.fillStyle=t==="ESP32"?"#252730":"#bdbfd2",e.font="bold 36px monospace",e.fillText(t,90,156);for(let n=0;n<6;n++)i(e,312,72+n*27,31,14,2,"#d7b668");i(e,392,90,88,122,8,"#bbbbc5")}if(!o)for(const n of[16,464])for(const r of[16,284])ce(e,n,r);return e.canvas}export{he as a,ye as b,Se as c,ve as d,ne as e,ge as f,se as g,oe as h,be as i,pe as j,xe as l,we as p};
