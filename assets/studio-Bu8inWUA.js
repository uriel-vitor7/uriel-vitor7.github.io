import{m as tt,o as no,p as Pa,q as Ca}from"./index-DdTRvEC_.js";import{W as Ra}from"./webgl-CSmDKQi6.js";import{s as j,c as Y,p as te,d as Me,a as P,b as q,e as Yt,f as ca,M as Fa,r as Ia,g as Da}from"./raster-COphypaR.js";import{am as Ie,al as He,dd as Ae,au as ko,bA as Oa,g as Xe,e$ as So,a as Se,cV as vo,a3 as Ht,L as To,a1 as jt,an as Lo,ek as Ea,M as Fe,bI as Ua,b as Vo,ak as Rt,ag as go,S as _a,eW as Ha,V as Lt,cz as ja,P as Va,cs as Ba,eP as Bo}from"./three-core-B1yXBk91.js";import{g as Na,f as $a,p as qa,h as Ga,i as Wa,d as Xa,a as Ya,j as Qa,l as Ka}from"./textures-CIb5ImcB.js";import{G as Za}from"./GLTFLoader-BxIvaIfD.js";import{q as Ja,s as No,a as er,b as tr,w as io}from"./performance-3bwc7E4c.js";import"./index-DGfGVSj5.js";const fa={desk:[0,292],mousepad:[292,288],wall:[580,400],floor:[980,212]},Ee=640,Ft=1224,xo=1192;function or(e){if(e.length!==Ee*(Ft-xo)*4)return;const t=e.length-4,o=e[t]*256+e[t+1];if(e[t+2]!==47||!o||o*4>t)return;const a=new Uint8Array(3*o);for(let i=0;i<o;i++)a.set(e.subarray(4*i,4*i+3),3*i);return a}function ar(e){if(!e||e.width!==Ee||e.height!==Ft)return;const t=j(Ee,Ft),o=Y(t);o.drawImage(e,0,0);const a=or(o.getImageData(0,xo,Ee,Ft-xo).data);if(a)return{map:t,data:a}}function rr(e,t){const o=e.find(a=>!a.lit&&a.layer==="fixed");return!o||!t||t.data.length!==o.geo.attributes.position.count*3?!1:(o.geo.setAttribute("transport",new Ie(t.data,3,!0)),!0)}function At(e,t,o,a){const[i,l]=fa[o],c=Y(j(Ee,l));c.drawImage(t.canvas,0,i,Ee,l,0,0,Ee,l);const s=c.getImageData(0,0,Ee,l),r=s.data,{width:n,height:f}=e.canvas,d=o==="wall"?n*1800/2048:n,h=o==="wall"?[d*46/360,f*68/236,d*268/360,f*168/236]:o==="floor"?[d*46/360,0,d*268/360,f*89/360]:[0,0,d,f],u=o==="wall"?.68:o==="floor"?.7:.82,p=o==="mousepad"?22:o==="floor"?11:29,m=new Uint8ClampedArray(r.length);for(let g=0;g<r.length;g+=4){const y=1-(1-r[g]/255)*u;for(let S=0;S<3;S++)m[g+S]=y*(r[g+1]/255*p*a[S]+r[g+2]/255*(S===2?14:11));m[g+3]=255,r[g]=r[g+1]=r[g+2]=y*255}e.save(),c.putImageData(s,0,0),e.globalCompositeOperation="multiply",e.drawImage(c.canvas,...h),r.set(m),c.putImageData(s,0,0),e.globalCompositeOperation="lighter",e.drawImage(c.canvas,...h),e.restore()}const It=44.47,Dt=19.985,ye=1.1,Vt={x:64,y:144,width:1920,height:864},$o=[[.43,.33,.43,0,ye],[.3,.368,.3,-.22,ye],[.12,.38,.18,.24,.67],[-.105,.293,.09,1.25,.155],[-.102,.04,.04,1.61,.155]];function nr(e,t){const o=[],a=[],i=[],l=[];for(const[n,f,d,h,u]of $o)for(let p=0;p<4;p++){const m=p===0||p===3?1:-1,g=p<2?1:-1;for(let y=0;y<=4;y++){const S=(p+y/4)*Math.PI/2,M=Math.cos(S),k=Math.sin(S);o.push(m*(It-u)+M*(u-n),f,g*(Dt-u)+k*(u-n)),a.push(M*Math.sin(h),Math.cos(h),k*Math.sin(h)),i.push(.5+(m*(It-ye)+M*(ye-d))/(2*It),.5-(g*(Dt-ye)+k*(ye-d))/(2*Dt))}}for(let n=1;n<19;n++)l.push(0,n+1,n);for(let n=0;n<$o.length-1;n++)for(let f=0;f<20;f++){const d=n*20+f,h=n*20+(f+1)%20;l.push(d,h,h+20,d,h+20,d+20)}const r=new He;r.setAttribute("position",new Ae(o,3)),r.setAttribute("normal",new Ae(a,3)),r.setAttribute("uv",new Ae(i,2)),r.setIndex(l),e.put(r,te(t),e.matrix([-3,0,17])),r.dispose()}function ir(e,t){const{x:o,y:a,width:i,height:l}=Vt;e.save(),e.canvas.width<i&&(e.imageSmoothingQuality="high"),t?e.drawImage(t,o,a,i,l,0,0,e.canvas.width,e.canvas.height):(e.fillStyle="#e9e9eb",e.fillRect(0,0,e.canvas.width,e.canvas.height));const c=2*It,s=2*Dt;e.scale(e.canvas.width/c,e.canvas.height/s);function r(n,f,d,h=0){e.strokeStyle=d,e.lineWidth=f,e.lineDashOffset=h,e.beginPath(),e.moveTo(ye,n),e.arcTo(c-n,n,c-n,s-n,ye-n),e.arcTo(c-n,s-n,n,s-n,ye-n),e.arcTo(n,s-n,n,n,ye-n),e.arcTo(n,n,ye,n,ye-n),e.closePath(),e.stroke()}r(.34,.14,"#00000055"),r(.17,.38,"#0a0b0f"),r(.19,.19,"#202126"),r(.33,.045,"#49484c"),e.setLineDash([.086,.102]),r(.1,.13,"#46464c"),r(.2,.12,"#5a5a61",.039),r(.28,.08,"#37373d",.07),e.restore()}const ze=96,it=[0,.023,.08,.24,.43,.63,.81,.93,.976,1],Bt=[7,11];function da(e){const t=new ko(1,1,ze,it.length-1),{position:o,uv:a}=t.attributes,i=[0];for(const[l,c]of it.entries())for(let s=0;s<=ze;s++){const r=s/ze,n=l*(ze+1)+s,f=2*Math.PI*r,d=f*7.5+.26*Math.sin(3*f+.6)+.17*Math.cos(5*f)+.34*c*Math.sin(f*2.4+4*c),h=Math.cos(d),u=89.6+89*r+(1-r)*(.62*Math.cos(5*c)-.25*c)+Math.sin(f*.5)*c*(1.7*Math.sin(2*f+4*c)-.8),p=-36.1+(3.42-.5*c+.51*Math.cos(2.4*f-3*c))*h+.68*Math.sin(2*d-.32)+.6*Math.sin(3.2*f+2*c)+.72*c*c,m=148-222.55*c+(.48*h+.22*Math.sin(f*3))*c**6;o.setXYZ(n,u,m,p),l===4&&s&&i.push(i[s-1]+Math.hypot(u-o.getX(n-1),p-o.getZ(n-1)))}for(let l=0;l<o.count;l++)a.setXY(l,(e?2:0)+i[l%(ze+1)]/i[ze],1-it[Math.floor(l/(ze+1))]);return t.computeVertexNormals(),t}function sr(e,t,o){const a=da(!o),i=[],l=ze+1;for(let c=0;c<it.length-1;c+=3)for(let s=0;s<ze;s+=2){const r=c*l+s,n=r+3*l;i.push(r,n,r+2,n,n+2,r+2)}e.put(a,te(o??t),e.matrix([0,0,0]),!1,i),a.dispose(),e.box([134,148.65,-36.2],[90.8,1.6,10.8],P(39,.3)),e.box([134,147.9,-31],[90.8,.45,.42],P(68,.31))}function lr(e){const t=j(672,1056),o=Y(t),a=Y(j(96));a.imageSmoothingQuality="high",a.drawImage(e.canvas,0,0,96,96),a.fillStyle="rgba(56,57,59,.48)",a.fillRect(0,0,96,96);for(let n=0;n<Bt[1];n++)for(let f=0;f<Bt[0];f++)o.drawImage(a.canvas,f*96,n*96);const i=da(!1),{normal:l,position:c,uv:s}=i.attributes,r=Y(j(672,it.length));for(let n=0;n<it.length;n++){const f=r.createLinearGradient(0,0,672,0);for(let d=0;d<=ze;d++){const h=n*(ze+1)+d,u=Math.round(255*(.62+.24*l.getZ(h)-.22*l.getX(h)+.055*(c.getZ(h)+36)));f.addColorStop(s.getX(h),"rgb("+u+","+u+","+u+")")}r.fillStyle=f,r.fillRect(0,n,672,1)}i.dispose(),o.globalCompositeOperation="multiply",o.drawImage(r.canvas,0,0,672,1056),o.fillStyle="rgb(225,225,225)",o.fillRect(0,1024,672,32);for(const n of[0,665])o.fillRect(n,0,7,1056);o.fillStyle="rgb(150,150,150)",o.fillRect(0,1024,672,1),o.fillRect(0,24,672,1);for(const n of[7,664])o.fillRect(n,0,1,1056);return o.globalCompositeOperation="source-over",Me(t),t}const cr=[[3,2,996,94],[3,99,996,191],[142,196,733,290],[3,296,996,390],[3,395,490,489],[496,395,730,489],[735,395,997,489],[3,494,996,588],[3,594,501,686],[507,594,997,686],[3,692,996,785],[3,791,268,885],[274,791,502,885],[508,791,737,885],[744,791,997,885],[3,891,996,986]],st=12;function fr(){const e=[];let t=481;const o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;let a=[];for(let i=0;i<360/st;i++){const l=[];let c=0;for(;c<360;){const s=cr.flatMap(([S,M,k,C],T)=>{if(l.length&&e[e.length-1].index===T)return[];const L=(k-S)*.12,x=Math.min(360-c,L);return 360-c-x>0&&360-c-x<18?[]:a.some(w=>Math.abs(w-c-x)<13)?[]:[{index:T,left:S,top:M,right:k,bottom:C,len:x}]}),r=s[Math.floor(o()*s.length)]??{index:1,left:3,top:99,right:996,bottom:191,len:Math.min(360-c,93)},{index:n,left:f,top:d,right:h,bottom:u,len:p}=r,m=f+o()*Math.max(0,h-f-p/.12),g=Math.min(h,m+p/.12),y=o()<.5;e.push({index:n,x:c,y:i*st,len:p,u:y?g:m,v:y?u:d,du:y?m-g:g-m,dv:y?d-u:u-d}),c+=p,c<360&&l.push(c)}a=l}return e}const Nt=fr();function dr(e,t){const o=[],a=[],i=[];for(const{x:c,y:s,len:r,u:n,v:f,du:d,dv:h}of Nt){const u=o.length/3;for(const[p,m]of[[0,0],[0,1],[1,1],[1,0]])o.push(c+p*r-180,-76,s+m*st-44),a.push((n+p*d)/1e3,1-(f+m*h)/1e3);i.push(u,u+1,u+2,u,u+2,u+3)}const l=new He;l.setAttribute("position",new Ie(new Float32Array(o),3)),l.setAttribute("uv",new Ie(new Float32Array(a),2)),l.setIndex(i),l.computeVertexNormals(),e.put(l,te(t),e.matrix([0,0,0])),l.dispose()}function ur(){const e=new Float32Array(Nt.length*4*3);let t=0;for(const{len:o}of Nt)for(const[a,i]of[[-1,-1],[-1,1],[1,1],[1,-1]])e[t++]=a,e[t++]=i,e[t++]=o;return new Ie(e,3)}function hr(e,t){e.save(),e.scale(e.canvas.width/360,e.canvas.height/360),e.fillStyle="#311c0f",e.fillRect(0,0,360,360);for(const{x:o,y:a,len:i,u:l,v:c,du:s,dv:r}of Nt)e.save(),e.translate(o+i/2,a+st/2),s<0&&e.rotate(Math.PI),e.drawImage(t,Math.min(l,l+s),Math.min(c,c+r),Math.abs(s),Math.abs(r),-i/2+.04,-st/2+.04,i-.08,st-.08),e.restore();e.fillStyle="rgba(9,10,14,0.44)",e.fillRect(0,0,360,360),e.restore()}const so=[[1.1,0],[1.1,.11],[1.39,.18],[1.47,.26],[1.47,5.17],[1.44,5.31],[1.36,5.42],[1.23,5.5],[1.08,5.52],[0,5.52]];function mr(e,t){const o=[],a=[],i=[];function l([s,r]){return[[-180+s,r-76,295],[-180+s,r-76,-44+s],[180-s,r-76,-44+s],[180-s,r-76,295]]}for(let s=1;s<so.length;s++){const r=l(so[s-1]),n=l(so[s]);for(let f=0;f<3;f++){const d=o.length/3;for(const[h,u]of[[0,0],[1,0],[1,1],[0,1]]){const p=(u?n:r)[f+h];o.push(...p),a.push(f===1?.003+.744*(p[0]+180)/360:.76+.11*(p[2]+44)/339,.03+.94*(p[1]+76)/5.52)}i.push(d,d+1,d+2,d,d+2,d+3)}}const c=new He;c.setAttribute("position",new Ie(new Float32Array(o),3)),c.setAttribute("uv",new Ie(new Float32Array(a),2)),c.setIndex(i),c.computeVertexNormals(),e.put(c,te(t),e.matrix([0,0,0])),c.dispose()}function yo(e,t,o,a){const i=new Oa(...a),l=i.attributes.uv;for(let c=0;c<l.count;c++)l.setX(c,.94+.05*l.getX(c));e.put(i,te(t),e.matrix(o)),i.dispose()}const dt=[43.84,-76,74],yt=.48,ua=P(37,.14),ot=P(13,.085),vt=P(54,.21),ha=P(32,.19),be=P(26,.29),Ge=P(27,.51),pr=P(115,.73),Pt=P(24,.11),vr=P(20,.09),lt=[0,0,0],qo=(e,t)=>Math.sign(e)*Math.abs(e)**t;function $t(e,t,o,a){const i=new He;i.setAttribute("position",new Ie(new Float32Array(t.flat()),3)),i.setIndex(o),i.computeVertexNormals(),e.put(i,a,e.matrix(lt)),i.dispose()}function ke(e,t,o,a=!0,i){const l=t[0].length,c=[];for(let s=1;s<t.length;s++)for(let r=0;r<(a?l:l-1);r++){const n=(s-1)*l+r,f=(s-1)*l+(r+1)%l;c.push(n,n+l,f,f,n+l,f+l)}if(a){const s=(t.length-1)*l;for(let r=1;r<l-1;r++)c.push(0,r,r+1,s,s+r+1,s+r)}$t(e,t.flat(),c,o)}function gt(e,t,o,a,i=16,l=.57){return Array.from({length:i},(c,s)=>{const r=2*q*s/i;return[t*qo(Math.cos(r),l),e,o+a*qo(Math.sin(r),l)]})}function bo(e,t,o,a,i=!1){const l=i?P(231,.12):P(67,.16),c=[[[.72,0],[3.1,0],[5.29,4.06],[4.55,5.3],[0,5.3],[.5,2.06],[1.47,3.54],[1.44,3.92],[3.46,3.92],[2.12,1.38],[.49,1.38]],[[4.2,0],[9.5,0],[8.8,1.45],[7.25,1.45],[6.6,5.3],[5.2,5.3],[5.78,1.45],[3.95,1.45]],[[9.85,0],[13.6,0],[13.4,1.1],[11.6,2.43],[12.75,4.15],[11.65,5.3],[7.55,5.3],[7.82,3.97],[10.62,3.97],[9.27,2.22],[10.67,1.35],[9.04,1.35]],...Array.from({length:11},(s,r)=>[[r*1.11,5.8],[r*1.11+.86,5.8],[r*1.11+.78,6.4],[r*1.11-.08,6.4]])];for(const s of c){const r=s.map(([f,d])=>new Xe((f-6.6)*a/13.6,(3.2-d)*a/13.6)),n=So.triangulateShape(r,[]).flat();$t(e,r.map(f=>[f.x*(i?1:-1),f.y+t,o+f.y*.06]),n,l)}}function Ao(e,t,o,a,i){e.tube(t,o,a,i,3)}function gr(e){const t=[[45,18,24,6,4],[46,21,25,8,6],[50,23,25.5,9,9],[56,24,26,10,11],[63,23.8,26.4,10,10],[71,22.6,26.8,9,7],[78,23,27.2,8,7],[84,25,27.5,8,8],[90,28,27.8,8,9],[94,29,28,8,9],[97,28.6,28.2,8,8],[100,27,28.4,8,7],[102,25,28.5,8,6,5.3,12],[102.8,24,28.55,8,5,4,13],[104,22.5,28.6,8,4,3.9,13],[110.8,17.2,29,8,1.8,3.35,10],[111.8,16.6,29.06,8,1.6,3.3,9],[113.1,16,29.14,8,1.45,3.3,4.7],[114,15.6,29.2,8,1.3],[118,14,29.44,8,1],[123,12.5,29.74,8,.5],[126.2,10.3,29.8,7.5,.4],[128,7.4,29.3,6.3,.3],[128.8,4.9,28,3.8,.2],[129,2,26.6,1,.1]];for(const a of[-1,1]){const i=t.map(([m,g,y,S,M,k=g*.19,C=g*.48])=>{const T=y-S;return[[0,T],[k,T+.13],[(k+C)/2,T+.14],[C,T+.28],[g*.61,T-M*.24],[g*.78,T-M*.8],[g*.88,T-M],[g*.956,T-M+.64],[g,T-M*.89+S*.39],[g*.985,y-M*.71-.8],[g*.9,y-M*.43],[g*.74,y-M*.15],[C,y-.25],[(k+C)/2,y-.12],[k,y-.06],[0,y]].map(([x,w])=>[a*x,m,w])}),l=(m,g)=>m>12&&m<=17&&(g===1||g===2||g===12||g===13),c=[],s=16;for(let m=1;m<i.length;m++)for(let g=0;g<15;g++){if(l(m,g))continue;const y=(m-1)*s+g;c.push(y,y+s,y+1,y+1,y+s,y+s+1)}const r=s*(i.length-1);for(let m=1;m<15;m++)c.push(0,m,m+1,r,r+m+1,r+m);$t(e,i.flat(),a<0?c.reverse():c,ua);const n=[[12,1],[12,2],[12,3],[13,3],[14,3],[15,3],[16,3],[17,3],[17,2],[17,1],[16,1],[15,1],[14,1],[13,1]],f=(m,g,y)=>n.map(([S,M])=>{const[k,C,T]=i[S][m?15-M:M];return[a*7.5+(k-a*7.5)*g,107+(C-107)*g,T+(m?1:-1)*y]}),d=[f(!1,1.18,-.07),f(!1,1.13,.55),f(!1,.97,.54),f(!1,.93,0),f(!0,.93,0),f(!0,.97,.52),f(!0,1.13,.52),f(!0,1.18,-.05)],h=[];for(let m=0;m<d.length-1;m++)for(let g=0;g<n.length;g++){const y=m*n.length+g,S=m*n.length+(g+1)%n.length;h.push(y,S,y+n.length,S,S+n.length,y+n.length)}$t(e,d.flat(),a===-1?h:h.reverse(),be);const u=(m,g,y,S,M,k,C)=>{const T=i.slice(g,y).map(L=>{const[x,w,D]=L[m],V=x+a*S,X=D+M,O=[[V-k,w,X],[V,w,X+Math.sign(M)*.083],[V+k,w,X]];return M>0?O.reverse():O});ke(e,T,C,!1)};u(11,0,13,0,.11,.16,ot),u(7,1,24,.1,-.12,.135,vt),u(4,1,13,0,-.11,.14,ot);const p=t.slice(0,15).map(([m])=>m).concat(105.6).map(m=>{const g=25.45+.063*(m-45);return[[a*9-1.08,m,g],[a*9+1.08,m,g]]});ke(e,p,Pt,!1),ke(e,p.map(m=>m.slice().reverse()),Pt,!1),e.box([a*9,85,28.15],[2.75,4.45,.85],be),e.box([a*9,85.7,28.62],[2.35,.58,.25],vt),e.box([a*9,83.8,28.62],[1.54,1.45,.23],ot),e.box([a*9,105.3,23.2],[2.1,1.05,11],Pt),e.box([a*6.6,105.4,29.63],[1.85,3,.6],be)}e.box([0,105.4,29.1],[19,2.05,.63],Pt);const o=[];for(let a=0;a<=4;a++)for(const[i,l]of[[0,0],[.65,.64],[3,1.12],[5.3,.6]]){const c=65+a*6.3+i;o.push([-1,-.92,-.53,0,.53,.92,1].map(s=>[s*10,c+3*(1-Math.abs(s)),17.3+(c-65)*.057-l+.55*s*s]))}ke(e,o,ha,!1);for(const a of[-1,1])Ao(e,[[a*10,64,17.9],[a*10,80,18.75],[a*10,95,19.7],[a*10,101,20.1]],.21,ot,9);bo(e,122.3,29.84,9.3,!0),bo(e,122.3,21.32,8.3)}function Go(e,t,o,a,i,l,c=!1){const r=[[-1,.62],[-.96,.93],[-.86,1],[-.68,.93],[-.62,.89],[-.57,.94],[0,1],[.57,.94],[.62,.89],[.68,.93],[.86,1],[.96,.93],[1,.62]].map(([n,f])=>{const d=c?1.5*n*n:-1.2*n*n;return gt(n*a,i*f+d,o-Math.abs(n)*1.45,l*f,16,.65).map(([h,u,p])=>[u,t-h,p])});ke(e,r,ha);for(const n of[4,8]){const f=r[n];Ao(e,[...f.slice(1,9),f[9]],.097,ot,8)}bo(e,t,o-l-.54,c?7:8.7)}function xr(e){const t=[[-28,16,45,44,43],[-27.5,20,48,47,41],[-26,23,49.8,50,39],[-22,25,50,52,38],[-16,26,49.7,55,38],[-7,26.5,49.2,57,38],[3,26.5,48.9,56,38],[11,26.3,48.6,54,38],[19,25.6,48.4,51,38],[24,24.2,48,49,38.3],[26,22.7,47,47.8,39],[27,20,45,46,41]].map(([o,a,i,l,c])=>{const s=[[0,i],[a*.56,i+.18],[a*.69,i+.05],[a*.73,i-.38],[a*.84,l-.65],[a*.92,l],[a*.98,l-.46],[a,(l+c)/2],[a*.96,c+.9],[a*.81,c],[0,c]];return[...s,...s.slice(1,-1).reverse().map(([r,n])=>[-r,n])].map(([r,n])=>[r,n,o])});ke(e,t,ua);for(const o of[3,5,15,17]){const a=t.map(i=>{const[l,c,s]=i[o];return[[l+.16,c+.14,s-.07],[l,c+.22,s-.07],[l-.16,c+.14,s-.07]]});ke(e,a.map(i=>i.reverse()),o===3||o===17?ot:vt,!1)}for(const o of[-1,1]){e.box([o*25,43,17],[3.6,9,17],be),e.box([o*24.4,54.8,19.7],[3.25,24,7.8],be,1.35,[-.045,0,0]),e.cyl([o*26.65,45,18],3.42,1.28,Ge,[0,0,q/2],3.42,14),e.cyl([o*27.38,45,18],1.28,.18,vt,[0,0,q/2],1.28,8),e.box([o*24,37.4,-4],[19.5,1.4,6],Ge),e.box([o*32.25,41,-4],[4.65,8.7,6.3],be,.69),e.cyl([o*32.25,53,-4],1.85,19,Ge,lt,2.05,12),e.cyl([o*32.25,61.5,-4],2.18,8.7,be,lt,2.1,12),e.box([o*34.45,62,-4],[1.06,1.12,4],vt);const a=[[-15,.8],[-14.6,2.55],[-13,4.25],[-9,5],[0,4.68],[5,4.2],[7,3.35],[8,1.1]].map(([i,l])=>gt(i,l,0,1.78,12,.68).map(([c,s,r])=>[o*32.25+c,66.8-r+.037*c*c+.006*(i+4)**2,s]));ke(e,a,be)}e.box([0,36,0],[20,4,21],Ge),Ao(e,[[6,36,2],[19,36,2],[23,34,1],[25,33,-1]],.49,Ge,5),e.box([25.5,32.8,-3],[3.6,1.5,6.5],be,0,[.27,0,.12])}function yr(e){ke(e,[[9,4.6],[16.2,4.6],[16.6,3.96],[17.3,3.8],[26,3.05],[26.4,2.96],[26.5,2.35],[32,2.35],[32.3,3.5],[35,3.6]].map(([o,a])=>gt(o,a,0,a,16,1)),Ge);for(let o=0;o<5;o++)e.group(lt,[0,o*2*q/5,0],()=>{ke(e,[[2,14,3.44,2.15],[7,14.1,3.15,2.08],[14,13.7,2.95,2],[22,12.35,2.71,1.9],[29,10.4,2.25,1.69],[32.5,9,2.05,1.55],[34,8.8,1.45,1.3]].map(([i,l,c,s])=>gt(i,c,0,s,8,.69).map(([r,n,f])=>[r,l-f,n])),Ge),e.cyl([0,7.34,32.5],1.36,1.92,pr,lt,1.28,8),e.cyl([0,6.4,32.5],1.82,.83,be,lt,1.82,8),e.box([0,4.85,32.93],[2.1,3.7,3.45],be,0,[.26,0,0]);for(const i of[-1,1]){const c=[[.65,2.7],[.92,3.15],[2.19,3.15],[2.51,2.79],[2.51,2.32],[2.16,2.1],[2.16,.84]].map(([s,r])=>gt(i*s,r,33.6,r,12,1).map(([n,f,d])=>[f,3.15-n,d]));ke(e,i===1?c:c.reverse(),vr);for(let s=0;s<4;s++)e.box([i*2.37,3.15,33.6],[.38,.26,4.5],be,0,[s*q/4,0,0])}})}function br(e){e.group(dt,[0,yt,0],()=>{gr(e),xr(e),Go(e,58.7,12,16.6,8.7,5.5),Go(e,103.4,16.5,12.3,6.65,4.52,!0),yr(e)},"chair")}function wr(e,t,o,a){const i=a-yt*o,l=Math.cos(i),c=Math.sin(i),[s,,r]=dt;return e.makeRotationY(i).setPosition(s+t+8.16*o-l*s-c*r,0,r+52*o+c*s-l*r),e}const qt=P(12,.11),Ze=P(28,.25),ct=P(39,.29),lo=P(169,.86),Wo=P(193,.87),Xo=[-q/2,0,0];function Mr(e,t,o=t.strip,a=!0){const{plane:i,box:l,cyl:c}=e;for(const s of[0,-1,1]){const r=s?8:10,n=new ko(s?339:360,236,r,r),f=n.attributes.uv;for(let d=0;d<f.count;d++){const h=f.getX(d),u=s===1?h:1-h;f.setX(d,(s?1801+246*u:.5+1799*h)/2048)}e.put(n,te(t.wall),e.matrix([s*180,42,s?125.5:-44],[0,-s*q/2,0])),n.dispose()}a?dr(e,t.floor):i([0,-76,136],360,360,te(t.floor),Xo,0,12),mr(e,o),yo(e,t.strip,[0,-70.3,-42.5],[204,.5,.38]),yo(e,t.strip,[0,.12,-40.5],[174,.47,.56]),sr(e,t.wall,t.curtain),l([0,-1.9,0],[176,3.55,80],Ze,.45),i([0,0,0],176,80,te(t.desk),Xo,0,6),l([0,-1.87,40.01],[175.2,.11,.02],ct);for(const s of[-84,84]){for(const r of[-36,36]){l([s,-39,r],[3.5,72,3.5],Ze,.16),l([s,-75.45,r],[3.8,1,3.8],qt,.18);for(const n of[-5,-8])c([s,n,r+1.8],.44,.18,ct,[q/2,0,0],.44,10)}l([s,-5,0],[3.55,3.5,75],Ze,.16),l([s,-72,0],[3.5,3.5,75],Ze,.16)}l([0,-6,-36],[166,4,3],Ze,.2),l([0,-1,38.8],[175.8,.06,.6],ct),l([0,-3.9,36],[165,2,2],Ze,.15),l([-3,.16,17],[89,.3,40],qt,.12),nr(e,t.mousepad)}function zr(e,t){const{box:o,group:a,ring:i,cyl:l,oval:c}=e;for(const s of[-1,1])a([75.4*s,0,-28],[0,-s*.13,0],()=>{if(t){o([0,19,0],[21.43,37.5,20.6],P(29,.17),.16),e.plane([0,18.9,10.84],21.6,37.8,te(t,235));return}o([0,19,0],[19.8,37,21],P(23,.16),.66);for(const n of[-7,7])for(const f of[-7,7])o([n,.44,f],[2.7,.88,2.7],qt,.24);o([0,19,10.56],[18.3,36.8,.9],P(14,.08),.37);for(const n of[-8.55,8.55])o([n,19,10.4],[1.74,36.86,1.87],lo,.42),o([n+.38,19,11.337],[.086,36.4,.045],Wo),o([n-.42,19,11.337],[.095,36.49,.045],ct);const r=[q/2,0,0];for(const[n,f]of[[11.1,7.65],[30.6,3.8],[23.1,1.89]]){l([0,n,11.28],f,.7,qt,r),i([0,n,11.72],f*.958,f*.06,n===30.6?Wo:ct),i([0,n,11.74],f*.82,f*.104,P(18,.27)),l([0,n,11.84],f*.72,.46,P(39,.16),r,f*.3,48);for(let d=0;d<5;d++)i([0,n,12.09],f*(.47+.055*d),.021,P(20,.12));c([0,n,12.05],[f*.4,f*.4,f*.14],P(18,.38))}o([0,30.6,12.66],[7.45,.28,.3],lo,.1),i([0,30.6,12.81],1.17,.14,lo);for(const n of[-6.3,6.3])for(const f of[2.1,35.9,19])l([n,f,11.13],.16,.23,ct,r,.16,8)})}const kr=[-7,.355,16],Sr=-.034,Tr=2.045,Lr=2.025,Ar=15,Pr=[["ESC","1 !","2 @","3 #","4 $","5 %","6 ^","7 &","8 *","9 (","0 )","- _","= +","←"],["TAB","Q","W","E","R","T","Y","U","I","O","P","[ {","] }","\\ |"],["CAPS","A","S","D","F","G","H","J","K","L","; :",`' "`,"↵"],["SHIFT","Z","X","C","V","B","N","M",", <",". >","/ ?","↑"],["CTRL","WIN","ALT","","ALT","FN","MENU","CTRL"]],Cr=[[1,1,1,1,1,1,1,1,1,1,1,1,1,2],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1.5],[1.75,1,1,1,1,1,1,1,1,1,1,1,2.25],[2.25,1,1,1,1,1,1,1,1,1,1,2.75],[1.25,1.25,1.25,6.25,1.25,1.25,1.25,1.25]],Rr=[3.17,2.96,2.77,2.62,2.54],Fr=[-.075,-.074,.018,.095,.105],Ir=1.34,Dr=-.057,Or=["~","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","DEL"],J={center:kr,yaw:Sr,pitch:Tr,depth:Lr,units:Ar,labels:Pr,widths:Cr,heights:Rr,tilts:Fr,plate:Ir,slope:Dr,functions:Or},Qt=1440,Kt=904,Gt=J.units*J.pitch,wo=J.labels.length*J.depth,ma=J.center,pa=J.yaw,Yo=J.labels.flatMap((e,t)=>{let o=-Gt/2;return e.map((a,i)=>{const l=J.widths[t][i]*J.pitch,c={label:a,x:o+l/2,z:(t-(J.labels.length-1)/2)*J.depth,w:l,j:t,i,y:J.heights[t],tilt:J.tilts[t]};return o+=l,c})});function Er(e,t,o){const a=te(t),i=J.plate,l=J.slope,c=P(222,.19),s=Gt,r=wo;function n(h,u,p,m,g,y,S,M){const k=[],C=[],T=[],L=m/2,x=g/2,w=S?[[L,x-S],[L-S,x],[-L+S,x],[-L,x-S],[-L,-x+S],[-L+S,-x],[L-S,-x],[L,-x+S]]:[[L,x],[-L,x],[-L,-x],[L,-x]],D=Math.hypot(1,y);for(const[O,b]of w)k.push(h+O,u+b*y,p+b),C.push(0,1/D,-y/D),T.push((M[0]+(.5+O/m)*M[2])/Qt,1-(M[1]+(.5+b/g)*M[3])/Kt);const V=[];for(let O=1;O<w.length-1;O++)V.push(0,O+1,O);const X=new He;X.setAttribute("position",new Ae(k,3)),X.setAttribute("normal",new Ae(C,3)),X.setAttribute("uv",new Ae(T,2)),X.setIndex(V),e.put(X,a,e.matrix([0,0,0])),X.dispose()}e.group(ma,[0,pa,0],()=>{e.pick("keyboard",[0,1.63,0],[s+.89,3.37,r+.89]),o||e.box([0,.67,0],[s+.8,1.1,r+.82],c,.22,[Math.atan(-l),0,0]),n(0,i+.009,0,s+.02,r+.02,l,0,[1045,505,370,306]);for(const{x:h,y:u,z:p,w:m,j:g,i:y,tilt:S,label:M}of Yo)o&&!M||(o||e.box([h,u-.53,p],[m-.36,1.04,J.depth-.29],c,.09,[Math.atan(-S),0,0]),n(h,u+.002,p,m-.581,J.depth-.533,S,.132,[y*96+3,g*96+3,90,90]))});let f=-1;function d(h){if(h===f)return;f=h;const u=Y(t),p=u.createLinearGradient(1045,505,1045,811);p.addColorStop(0,["#d54336","#d5e8fd","#54555b"][h]),p.addColorStop(.6,["#fe6658","#f2f5ff","#3d3e43"][h]),p.addColorStop(1,["#db3f32","#daebff","#4f5156"][h]),u.fillStyle=p,u.fillRect(1035,495,396,334),u.textAlign="left",u.textBaseline="middle";for(const{label:m,i:g,j:y,w:S}of Yo){const M=g*96,k=y*96,C=u.createLinearGradient(M,k,M+5,k+96);if(C.addColorStop(0,"#f3f4f7"),C.addColorStop(.38,"#e3e6ec"),C.addColorStop(.86,"#f4f4f6"),C.addColorStop(1,"#d8dae0"),u.fillStyle=C,u.fillRect(M,k,96,96),!m)continue;const T=["←","↑","↵"].includes(m),L=(J.depth-.533)/(S-.581);u.fillStyle=["#c34136","#41617d","#4b4e55"][h],u.textAlign=T?"center":"left",u.save(),u.translate(M+(T?48:3+7*L),k+27),u.scale(L,1),u.font="500 "+(m.length===1?31:19)+"px Arial, sans-serif",u.fillText(m,0,0,74/L),y===0&&(u.font="500 17px Arial, sans-serif",u.fillText(J.functions[g],0,37,70/L)),u.restore()}Me(t)}return d(2),d}const va=[-q/2,0,0],Ue=P(136,.54),We=P(174,.63),xt=P(9,.06),Qo=P(30,.27);function Z(e,t,o,a,i,l=3){const c=[];for(let s=0;s<4;s++){const r=e+(s===0||s===3?1:-1)*(o/2-i),n=t+(s<2?1:-1)*(a/2-i);for(let f=0;f<=l;f++){const d=(s+f/l)*q/2;c.push(new Xe(r+i*Math.cos(d),n+i*Math.sin(d)))}}return c}function Po(e,t,o,a,i){const l=new He;l.setAttribute("position",new Ae(o,3)),i&&l.setAttribute("uv",new Ae(i,2)),l.setIndex(a),l.computeVertexNormals(),e.put(l,t,e.matrix([0,0,0])),l.dispose()}function ge(e,t,o,a,i=[],l=!1){const c=So.triangulateShape(t,i).flat();l&&c.reverse(),Po(e,a,[t,...i].flat().flatMap(s=>[s.x,s.y,o]),c)}function le(e,t,o,a,i,l,c=[]){const s=t.length,r=[];for(let n=0;n<s;n++){if(c.includes(n))continue;const f=(n+1)%s;r.push(n,f,n+s,f,f+s,n+s)}Po(e,l,[...t.flatMap(n=>[n.x,n.y,o]),...a.flatMap(n=>[n.x,n.y,i])],r)}const Ur=[-8.48,-6.72];function Ko(e,t){e.group([0,0,0],[0,t*q/2,0],()=>{const o=[new Xe(-11.25,.16),new Xe(11.25,.16),new Xe(11.25,.79),new Xe(-11.25,.79)],a=Ur.map(i=>{const l=-t*i,c=Z(l,.475,1.02,.397,.194),s=Z(l,.475,.93,.334,.163);return le(e,c,18,s,17.964,We),le(e,s,17.964,s,17.68,xt),ge(e,s,17.68,xt),e.box([l,.475,17.783],[.664,.069,.202],P(83,.34)),c});ge(e,o,18,Ue,a)})}function _r(e){e.group([0,0,0],va,()=>{const a=Z(0,0,35.64,24.04,.77,4),i=Z(0,0,36,24.4,.95,4),l=Z(0,0,35.86,24.26,.88,4);ge(e,a,.012,Ue,[],!0),le(e,a,.012,i,.16,Ue),le(e,i,.16,i,.79,Ue,[9,19]),le(e,i,.79,l,.858,We);const c=Z(0,4.68,31.66,11.98,.34),s=Z(0,4.68,31.52,11.84,.27),r=Z(0,-6.37,16.62,9.54,.46),n=Z(0,-6.37,16.48,9.4,.39);ge(e,l,.858,Ue,[c,r]),le(e,c,.858,s,.769,We),ge(e,s,.769,P(95,.32)),le(e,r,.858,n,.802,Qo),le(e,n,.802,n,.849,We),ge(e,n,.849,P(141,.33));const f=Z(0,9.95,31.47,1.235,.2,2);le(e,f,.77,f,.833,xt),ge(e,f,.833,xt);const d=Z(15.03,9.95,1.24,1.15,.17,2),h=Z(15.03,9.95,1.14,1.05,.13,2);le(e,d,.833,h,.88,We),ge(e,h,.88,P(101,.7))}),Ko(e,-1),Ko(e,1);const t=Z(0,.718,7.64,.24,.117,2),o=Z(0,.735,7.54,.17,.082,2);le(e,t,12.205,o,12.226,We),ge(e,o,12.226,P(65,.38)),e.cyl([0,1.014,-11.63],.37,31.68,Qo,[0,0,q/2],.37,12)}function Hr(e){const t=Z(0,11.56,36.2,23.55,.82,4),o=Z(0,11.56,36.02,23.37,.73,4),a=Z(0,11.56,36.04,23.39,.74,4),i=Z(0,11.56,35.88,23.23,.66,4);ge(e,o,-.417,Ue,[],!0),le(e,o,-.417,t,-.318,Ue),le(e,t,-.318,t,-.065,Ue),le(e,t,-.065,a,.009,We),le(e,a,.009,i,.032,xt),ge(e,i,.032,P(11,.28)),e.group([0,11.56,-.423],[0,q,0],()=>{const l=P(56,.8),c=s=>ge(e,s.map(([r,n])=>new Xe(r,n)),0,l);c([[.02,1.45],[.09,1.79],[.31,2.12],[.66,2.37],[.98,2.46],[.94,2.15],[.72,1.78],[.43,1.54]]),c([[0,1.22],[.66,1.45],[1.12,1.46],[1.54,1.32],[1.86,1.02],[1.54,.76],[1.35,.44],[1.29,.08],[1.36,-.34],[1.61,-.7],[1.99,-.94],[1.77,-1.45],[1.43,-1.98],[1.12,-2.27],[.84,-2.32],[.31,-2.16],[0,-2.11],[-.34,-2.15],[-.78,-2.33],[-1.07,-2.29],[-1.43,-2.01],[-1.79,-1.44],[-2.03,-.81],[-2.13,-.24],[-2.09,.33],[-1.9,.83],[-1.54,1.23],[-1.16,1.41],[-.74,1.45]])})}const jr=["` 1 2 3 4 5 6 7 8 9 0 - = delete","tab Q W E R T Y U I O P [ ] \\","caps A S D F G H J K L ; ' return","shift Z X C V B N M , . / shift","fn control option command _ command option ← ↑ →"],Vr=["~!@#$%^&*()_+","           {}|",'          :"',"        <>?"],Br=["","⌃","⌥","⌘","","⌘","⌥","","",""],Zo=[[1,2],[1.5,1.5],[1.75,2.25],[2.25,2.75]],Nr=[1,1,1,1.25,5.5,1.25,1,1,1,1],$r=jr.flatMap((e,t)=>{let o=-15.64;const a=e.split(" ");return a.flatMap((i,l)=>{const s=(t===4?Nr[l]:l===0?Zo[t][0]:l===a.length-1?Zo[t][1]:1)*31.28/15,r=o+s/2;o+=s;const n=-8.185+t*2.094,f=t===4?Br[l]:Vr[t][l]?.trim(),d={x:r,z:n,w:s-.13,d:1.943,label:i,secondary:f,row:t,col:l};return i==="↑"?[{...d,d:.913,z:n-.515},{...d,d:.913,z:n+.515,label:"↓",col:10}]:[d]})});function qr(e,t){const o=t?.canvas.getContext("2d");e.group([0,0,0],va,()=>{for(const{x:a,z:i,w:l,d:c,row:s,col:r,label:n,secondary:f}of $r){const d=Z(a,-i,l-.089,c-.089,.125,1);if(!e.surfacesOnly){const M=Z(a,-i,l,c,.14,1);le(e,M,.771,d,.932,P(13,.13)),ge(e,d,.932,P(23,.19))}if(!t||!o)continue;const h=r*72,u=500+s*64,p=o.createLinearGradient(0,u,0,u+64);p.addColorStop(0,"#33343a"),p.addColorStop(.09,"#212127"),p.addColorStop(.87,"#19191f"),p.addColorStop(1,"#292a2e"),o.fillStyle=p,o.fillRect(h,u,72,64),o.textBaseline="middle";const m=n.length>1,g='px Arial, "Liberation Sans", "DejaVu Sans", sans-serif';o.fillStyle="#f3f3f7",o.textAlign=m&&s!==4?r===0?"left":"right":"center";const y=o.textAlign==="left"?6:o.textAlign==="right"?66:36;o.font=(m?13:c<1?30:f?17:20)+g,n!=="_"&&o.fillText(n,h+y,u+(m||f?46:33),m?Math.min(59,n.length*17/l):48),f&&(o.fillStyle="#e4e5ea",o.font="16"+g,o.fillText(f,h+(s===4?52:36),u+17)),n==="caps"&&(o.fillStyle="#92949c",o.fillRect(h+7,u+9,3,5));const S=d.flatMap(M=>[(h+36+68*(M.x-a)/(l-.089))/Qt,1-(u+32-60*(M.y+i)/(c-.089))/Kt]);Po(e,te(t,224),d.flatMap(M=>[M.x,M.y,.944]),So.triangulateShape(d,[]).flat(),S)}})}const ga=[-q/2,0,0],Wt=[0,0,0],Jo=[1170,302,250,66],ea=[809,766,207,46],xa=[60,841,1320,50],ta=[1360,10,64,256],oa=new ko;function _e(e,t,o,a,i,l,c=ga,s=255){const[r,n,f,d]=o,h=oa.attributes.uv;for(let u=0;u<4;u++)h.setXY(u,(r+u%2*f)/Qt,1-(n+(u>>1)*d)/Kt);e.put(oa,te(t,s),e.matrix(a,c,[i,l,1]))}function Gr(e,t){const o=Y(t),[a,i,l,c]=Jo,s=o.createLinearGradient(0,i,0,i+c);s.addColorStop(0,"#090a0d"),s.addColorStop(.09,"#3c3e42"),s.addColorStop(.16,"#27282c"),s.addColorStop(.74,"#1e2024"),s.addColorStop(.94,"#131519"),s.addColorStop(1,"#090a0b"),o.fillStyle=s,o.fillRect(a-12,i-8,l+24,c+16),o.textAlign="center",o.textBaseline="middle",o.fillStyle="#b9bbbf",o.font='bold 31px Arial, "Liberation Sans", "DejaVu Sans", sans-serif',o.fillText("SAMSUNG",a+l/2,i+c*.51,190),_e(e,t,Jo,[0,-18.79,.173],5.2,1.1,Wt);const r=[a,i,18,c];_e(e,t,r,[0,18.98,.145],75.1,.54,[-.075,0,0],162);for(const n of[-1,1])_e(e,t,r,[20.02*n,-18.79,.173],34.84,1.1,Wt),_e(e,t,r,[37.375*n,.24,.145],36.96,.61,[0,n*.078,-n*q/2],165)}function Mo(e,t,o,a,i){e.fillStyle=i;for(let l=-a;l<=a;l++){const c=Math.sqrt(a*a-l*l);e.fillRect(t-c,o+l,2*c,1)}}function Wr(e,t){const o=Y(t),[a,i,l,c]=ea;o.fillStyle="#101116",o.fillRect(a-8,i-6,l+16,c+12),o.textAlign="center",o.textBaseline="middle",o.font='500 24px Arial, "Liberation Sans", "DejaVu Sans", sans-serif',o.fillStyle="#a2a4aa",o.fillText("MacBook Pro",a+l/2,i+c*.52,l-28),_e(e,t,ea,[0,.776,.049],5.25,.8,Wt),o.fillStyle="#090a0c",o.fillRect(920,691,60,60);for(const[s,r]of[[21,"#35373c"],[17,"#06070a"],[10,"#293346"],[6,"#0e141c"]])Mo(o,950,721,s,r);o.fillStyle="#92b7c8",o.fillRect(945,716,4,4),_e(e,t,[926,697,48,48],[0,23,.043],.29,.29,Wt)}function Xr(e){const[t,o,a,i]=xa,l=e.createLinearGradient(0,o,0,o+i);l.addColorStop(0,"#505156"),l.addColorStop(.07,"#1d1c20"),l.addColorStop(.7,"#111015"),l.addColorStop(1,"#19181b"),e.fillStyle=l,e.fillRect(t-8,o-6,a+16,i+12),e.textAlign="center",e.textBaseline="middle";const c="#f6f7fa",s="#3b3a41",r=o+26;for(let n=0;n<9;n++){const f=t+95+92*n;if(e.fillStyle=s,e.fillRect(f-40,r-11,80,22),e.fillRect(f-38,r-14,76,28),e.fillRect(f-35,r-15,70,30),e.fillStyle=c,!n)e.font='bold 15px Arial, "Liberation Sans", sans-serif',e.fillText("esc",f,r);else if(n<=4){const d=n>2,h=n%2?4:6,u=r+(d?4:0);for(let p=0;p<(d?7:10);p++){const m=d?-q*p/6:q*p/5;for(let g=h+2;g<=h+4;g++)e.fillRect(f-1+g*Math.cos(m),u-1+g*Math.sin(m),2,2)}if(d){e.fillRect(f-12,r+7,24,2);for(let p=-h;p<=0;p++){const m=Math.sqrt(h*h-p*p);e.fillRect(f-m,u+p,2*m,1)}}else Mo(e,f,u,h,c),Mo(e,f,u,h-2,s)}else if(n<8){e.fillRect(f-10,r-3,5,7);for(let d=0;d<6;d++)e.fillRect(f-6+d,r-3-d,1,7+2*d);for(let d=0;d<(n===7?3:1);d++){const h=5+d*4;for(let u=-h*.72;u<=h*.72;u++)e.fillRect(f-1+Math.sqrt(h*h-u*u),r+u,2,1.5)}if(n===5)for(let d=-9;d<=9;d++)e.fillStyle="#302f35",e.fillRect(f+d-1,r+d-2,3,4),e.fillStyle=c,e.fillRect(f+d,r+d,3,1)}else for(let d=-7;d<=7;d++)e.fillRect(f-5,r+d,14-1.9*Math.abs(d),1)}e.fillStyle=c,e.font='bold 15px Arial, "Liberation Sans", sans-serif',e.textAlign="right",e.fillText("Desbloqueie com Touch ID",t+a-37,r,232),e.fillRect(t+a-31,r-1,19,2);for(let n=-6;n<=6;n++)e.fillRect(t+a-14-Math.abs(n),r+n,3,1)}function Yr(e,t){const o=Y(t);Xr(o),_e(e,t,xa,[-.675,.847,-9.95],29.99,1.136);const[a,i,l,c]=ta,s=o.createLinearGradient(a,i,a+l,i);s.addColorStop(0,"#65676b"),s.addColorStop(.5,"#74767a"),s.addColorStop(1,"#63666a"),o.fillStyle=s,o.fillRect(a-6,i-6,l+12,c+12),o.fillStyle="#25262a";for(let r=0;r<c;r+=4)for(let n=2+r%8/2;n<l;n+=6)o.fillRect(a+n,i+r,3,2.25);for(const r of[-1,1])_e(e,t,ta,[r*16.72,.874,-4.65],1.13,11.8,ga,205)}const Qr=[-q/2,0,0],ft=P(10,.075),we=P(18,.18),at=P(49,.36),et=P(111,.55),co=P(219,.24),Kr=P(13,.04),fo=P(64,.24),aa=new WeakMap;function Co(e){let t=aa.get(e);return t||(t=j(Qt,Kt),aa.set(e,t)),t}function ra(e){qr(e,Co(e))}function Zr(e,t=!1){const{box:o,group:a,oval:i,tube:l,cyl:c}=e,s=Co(e),r=Er(e,s,t);return a([21,.355,15],[0,-.13,0],()=>{if(e.pick("mouse",[0,1.94,0],[6.3,3.95,12.31]),!t){i([0,.54,0],[3.73,.57,6.14],fo),i([0,.95,.09],[3.77,1.16,6.2],co),i([0,1.27,.5],[3.59,2.31,5.68],co,[-.115,0,0],32);for(const n of[-1,1])i([n*1.61,1.61,-2.2],[1.8,1.26,3.74],co,[-.21,0,0]);l([[0,1.8,-5.7],[0,2.62,-4.38],[0,3.32,-3.56],[0,3.7,-1.83],[0,3.7,-.4]],.062,fo),c([0,3.35,-2.45],.7,.61,we,[0,0,q/2]);for(const n of[-1,1])l([[n*2.5,1.41,-5],[n*3.42,1.66,-2.7],[n*3.58,1.8,.5],[n*3.32,1.58,2.4]],.049,fo)}}),r}function Jr(e,t,o=ra){const{box:a,group:i,cyl:l,tube:c,pick:s,plane:r}=e,n=o===ra?Co(e):void 0;a([-2,31,-43.4],[16,16,1.1],we,.47),a([-2,31,-39.7],[6,7,7.4],at,.68),i([-2,34.3,-34],[0,0,0],()=>{a([0,0,-1.3],[75.8,38.9,2.6],we,.73),a([0,0,-.22],[75.6,38.7,.67],ft,.23),r([0,.23,.14],74.1,36.93,te(t.mips),[0,0,0],.14),n&&Gr(e,n),yo(e,t.strip,[32,-18.92,.18],[.5,.095,.085]),s("mips",[0,0,-1],[75.9,39,3],[-6,18,.3])}),c([[-2,22,-35],[-2,20,-39],[0,19,-42],[0,19,-44]],.23,we),i([-47,.34,5],[0,.135,0],()=>{e.surfacesOnly||_r(e),o(e),n&&Yr(e,n),s("hotel",[0,1,0],[36,2,24]),i([0,1.3,-11.7],[-.26,0,0],()=>{e.surfacesOnly||Hr(e),r([0,11.94,.052],34.9,21.53,te(t.hotel),[0,0,0],.21),n&&Wr(e,n),s("hotel",[0,11.6,0],[36.2,23.6,1],[-10.6,20.5,.2])})}),i([39,.05,-16],[0,-.235,0],()=>{a([0,.25,-3.73],[26,.49,8.5],ft,.19),a([0,5.4,-6.04],[23,11.57,.65],at,.27,[.42,0,0]),i([0,.11,0],[-.215,0,0],()=>{a([0,9.9,-.58],[28.6,20,.86],et,.38),a([0,9.9,-.101],[28.43,19.86,.29],ft,.12),r([0,9.9,.067],26.94,18.51,te(t.clinic),[0,0,0],.23),s("clinica",[0,9.9,0],[28.6,20,1],[0,18.37,.1])})}),i(Yt,[0,-.91,0],()=>{a([0,0,0],[14,14,14],we,.34);for(const f of[-5.69,5.69])for(const d of[-5.69,5.69])l([f,-7.18,d],1.02,.4,we,[0,0,0],.99,16);for(let f=0;f<5;f++)i([0,0,0],f===4?Qr:[0,[0,-q/2,q,q/2][f],0],()=>{a([0,0,6.96],[13.02,13.26,.28],we,.105),r([0,0,7.12],12.72,12.95,te(t.leds[f]),[0,0,0],.4)});s("cubo",[0,0,0],[14.7,14.6,14.7],[3,7.1,3])},"led")}function en(e){const{box:t,group:o,cyl:a,oval:i,tube:l,ring:c}=e;o([-6,0,-17],[0,-.035,0],()=>{t([0,.41,0],[23.6,.82,10],we,.24),t([0,.27,0],[23.72,.083,10.11],et);const s=P(197,.81);for(const r of[-11.7,11.7])for(const n of[-4.9,4.9])t([r,4.45,n],[.1,7.65,.1],s);for(const r of[-4.9,4.9])t([0,8.25,r],[23.43,.077,.075],s);for(const r of[-11.7,11.7])t([r,8.25,0],[.078,.077,9.8],s);o([0,.84,0],[0,.09,0],()=>{t([.6,.48,0],[16,.46,4.7],ft,.19),i([1,1.21,0],[6.7,1.18,2.05],at),i([3.3,2.03,0],[4.7,1.21,.85],we,[0,0,-.21]),t([-5.3,1.29,0],[8.5,.67,.99],et,.25,[0,0,.095]),t([-9,.37,0],[1.8,.31,6.25],at,.075),t([8,2.71,0],[.29,2.1,.4],ft),t([8,3.53,0],[1.79,.32,5.44],we,.1,[0,0,.2]),i([.12,2.65,0],[.64,.64,.62],et),l([[-1,2.55,-.76],[-.3,3.5,-.58],[.98,3.5,0],[-.3,3.5,.58],[-1,2.55,.76]],.11,ft);for(const r of[-1,1]){t([8,3.3,r*2.62],[1.98,1.29,.12],at),t([-9,.53,r*3],[1.92,.85,.16],we),t([1,1.24,r*1.98],[4.7,.22,.12],et);for(const n of[-6.12,6.16]){const f=r*2.73;a([n,1.28,f],1.28,1.5,Kr,[q/2,0,0]),c([n,1.28,f+r*.75],.88,.055,et),a([n,1.28,f+r*.77],.53,.18,at,[q/2,0,0]),t([n,1.23,0],[.25,.16,5.4],we)}}})})}const tn={desk:[0,176],mousepad:[176,174],wall:[350,240],floor:[590,128]},Ot=384,pt=768,Et=718;function na(e){const t=e.length-4,o=e[t]*256+e[t+1];if(t!==(pt-Et)*Ot*4-4||e[t+2]!==49||!o||o*4>t)return;const a=new Uint8Array(o*3);for(let i=0;i<o;i++)a.set(e.subarray(4*i,4*i+3),3*i);return a}function on(e,t){const o=na(e),a=na(t);if(o&&a&&o.length===a.length)return{displays:o,response:a}}function an(e){if(!e||e.width!==Ot||e.height!==pt*2)return;const t=j(Ot,pt*2),o=Y(t);o.drawImage(e,0,0);const a=l=>o.getImageData(0,l,Ot,pt-Et).data,i=on(a(Et),a(pt+Et));if(i)return{...i,map:t}}function rn(e,t){const o=e.find(a=>!a.lit&&a.layer==="fixed")?.geo;return!o?.hasAttribute("transport")||!t||t.displays.length!==t.response.length||o.attributes.position.count*3!==t.displays.length?!1:(o.setAttribute("screens",new Ie(t.displays,3,!0)),o.setAttribute("response",new Ie(t.response,3,!0)),!0)}function nn(e){const t=e.map(()=>({value:new Se})),o=e.map(()=>-1);let a=null;function i(){for(let r=0;r<e.length;r++){const n=e[r];if(o[r]===n.revision)continue;o[r]=n.revision;const f=t[r].value;try{a??=j(20,12).canvas.getContext("2d",{willReadFrequently:!0}),a.clearRect(0,0,20,12),a.drawImage(n.canvas,0,0,20,12);const d=a.getImageData(0,0,20,12).data;let h=0,u=0,p=0;for(let y=0;y<d.length;y+=4)h+=d[y]*d[y],p+=d[y+1]*d[y+1],u+=d[y+2]*d[y+2];const m=1/(255*Math.sqrt(d.length/4));f.set(Math.sqrt(h)*m,Math.sqrt(p)*m,Math.sqrt(u)*m);const g=f.x*.26+f.y*.64+f.z*.1;f.multiplyScalar(1.45).addScalar(-.45*g).clampScalar(0,1)}catch{f.set(.38,.41,.46)}}}const[l,c,s]=t;return{update:i,uniforms:{monitorLight:l,notebookLight:c,tabletLight:s}}}function sn(){const t=new Uint8Array(65536),o=new Float32Array(16384);let a=490;for(let c=0;c<o.length;c++)a=Math.imul(1664525,a)+1013904223>>>0,o[c]=a/4294967296-.5;const i=(c,s)=>o[(c&127)+128*(s&127)];for(let c=0,s=0;c<128;c++)for(let r=0;r<128;r++,s+=4){t[s]=128+118*(i(r+1,c)-i(r-1,c)),t[s+1]=128+118*(i(r,c+1)-i(r,c-1)),t[s+2]=128+163*i(r,c)+76*i(r>>2,c>>2);const n=(r&3)===1||(r&3)===2,f=(c&3)===1||(c&3)===2;t[s+3]=128+(n===f?80:-80)+32*i(r,c)}const l=new vo(t,128,128);return l.magFilter=Ht,l.minFilter=To,l.wrapS=l.wrapT=jt,l.generateMipmaps=!0,l.needsUpdate=!0,l}const Xt=`
uniform vec3 monitorLight,notebookLight,tabletLight;
vec3 displayFill(vec3 w){
 return monitorLight*w.r+notebookLight*w.g+tabletLight*w.b;
}
`;function Zt(e){const[t,o]=tn[e];return"vec2("+t+".,"+o+".)"}const ln=Xt+`
uniform sampler2D localField,detailTex;
vec2 patchUV(vec2 uv,vec2 area){
 vec2 size=vec2(384.,area.y);
 return (clamp(uv*size,vec2(.5),size-.5)+vec2(0.,area.x))/vec2(384.,1536.);
}
vec3 returnLight(vec2 uv,vec2 area){
 return texture2D(localField,patchUV(uv,area)+vec2(0.,.5)).rgb;
}
void localLight(vec2 uv,vec2 area,out vec3 display,out vec3 response){
 vec2 atlas=patchUV(uv,area);
 display=displayFill(texture2D(localField,atlas).rgb);
 response=texture2D(localField,atlas+vec2(0.,.5)).rgb;
}
`,cn=`
attribute vec3 color;
varying vec3 rgb,eye;
varying vec4 reflected;
varying vec2 coords;
void main(){
 coords=uv;
 rgb=color;
 vec3 axis=normalize(mat3(modelMatrix)*normal);
 eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 // For a plane both projections are linear in eye. Interpolate the raw ray,
 // then normalise once in the fragment, even at oblique angles.
 reflected=vec4(reflect(-eye,axis),dot(eye,axis));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,fn=`
uniform sampler2D uMap,padTex;
uniform float stripPower,matte;
uniform vec4 coating;
uniform vec3 wallHue;
varying vec3 rgb,eye;
varying vec4 reflected;
varying vec2 coords;
void main(){
 vec4 screen=vec4(rgb,1.)*texture2D(uMap,coords);
 if(relight>.5){
   // Reflected softbox and edge of the room, evaluated in world space.
   float scale=inversesqrt(dot(eye,eye));
   vec3 r=reflected.xyz*scale;
   vec2 ray=r.xy/max(.22,r.z);
   float tilt=ray.x+.23*ray.y;
   float panel=smoothstep(-.86,-.43,tilt)*(1.-smoothstep(-.31,-.17,tilt))
        *smoothstep(-.21,.34,ray.y);
   float rib=1.-smoothstep(.016,.054+.13*matte,abs(tilt+.35));
   float rim=1.-clamp(reflected.w*scale,0.,1.);
   rim*=rim;
   rim*=rim;
   vec2 border=min(coords,1.-coords);
   float lip=1.-smoothstep(0.,.008,min(border.x,border.y*.58));
   // The matte monitor diffuses the broad studio reflection. The laptop
   // and tablet retain a sharper glass highlight and a deeper black level.
   float f=coating.x+coating.y*rim;
   float haze=smoothstep(-.75,.13,ray.y-.38*ray.x);
   vec3 glass=vec3(.81,.88,.97)*(panel*(.76+.28*rib)+matte*.32*haze)+.13;
   glass+=wallHue*stripPower*(.37*smoothstep(.17,.68,ray.x)+.32*lip);
   // Project the mat and pale peripherals into the glass, only where
   // the reflected ray really meets the desk. No reflection render pass.
   if(r.y<-.025){
     vec3 p=cameraPosition-eye;
     vec2 hit=p.xz+r.xz*((.33-p.y)/r.y);
     vec2 uv=(hit-vec2(-3.,17.))/vec2(88.94,39.97)+.5;
     vec2 uvEdge=min(uv,1.-uv);
     float pad=smoothstep(-.04,.035,min(uvEdge.x,uvEdge.y));
     if(pad>0.){
       vec3 mat=textureLod(padTex,clamp(uv,0.,1.),coating.z).rgb;
       vec2 top=hit+r.xz*(2.56/r.y);
       vec2 keys=abs(mat2(.9994,-.034,.034,.9994)*(top-vec2(-7.,16.)))-vec2(15.3,5.);
       float pale=max(1.-smoothstep(-1.3,1.1,max(keys.x,keys.y)),
         1.-smoothstep(.6,1.18,length((top-vec2(21.,15.))/vec2(3.4,6.))));
       glass+=pad*mix(.62*mat,vec3(.86),pale);
     }
   }
   float inset=lip*coating.w;
   screen.rgb=mix(screen.rgb,glass,f)*(1.-inset);
 }
 gl_FragColor=screen;
}`,ya=.84,rt=e=>e*e,Le=(e,t)=>Math.exp(-rt(e)-rt(t)),ia=512,uo=295;function ba(){const e=new Uint8Array(ia*uo*4),t=f=>Float32Array.from({length:450},(d,h)=>f((h+.5)*.8-180)),o=t(f=>1-.18*Math.exp(-(180-Math.abs(f))/9)),a=t(f=>.29*Le((f+87)/137,0)),i=t(f=>.7*Le(f/108,0)),l=t(f=>.74*Le(Math.max(0,Math.abs(f+2)-31)/23,0)),c=t(f=>.87*Le(Math.max(0,Math.abs(f)-68)/32,0)),s=t(f=>Le(Math.max(0,Math.abs(f)-83)/10,0)),r=t(f=>Le(Math.max(0,Math.abs(f)-92)/26,0)),n=Float32Array.from({length:62},(f,d)=>{const h=d/61;return .43+.24*(1-Math.exp(-h*10))-.1*h});for(let f=0,d=0;f<uo;f++){const h=160-(f+.5)*.8,u=Le(0,(h+33)/32),p=.94+.06*Le(0,(h-45)/63),m=Le(0,(h-94)/104),g=Le(0,(h-35)/29),y=Math.exp(-Math.abs(h-1)/43),S=Math.exp(-Math.abs(h)/7.7),M=Math.exp(-Math.abs(h+70.3)/13.6);for(let k=0;k<450;k++,d+=4){const C=(.57+a[k]*m)*p*o[k]*(1-u*i[k]);e[d]=Math.round(255*C),e[d+1]=Math.round(255*Math.min(1,l[k]*g+c[k]*y)),e[d+2]=Math.round(255*s[k]*S),e[d+3]=Math.round(255*r[k]*M)}for(let k=0;k<62;k++,d+=4)e[d]=Math.round(255*p*n[k])}return{data:e,width:ia,height:uo}}function dn(){const o=new Float32Array(65536),a=new Uint8Array(65536*4);let i=18503;const l=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<65536;r++)o[r]=(l()+l()-1)*.32;const c=(r,n)=>((n&255)<<8)+(r&255);for(let r=0;r<640;r++){const n=Math.floor(l()*256),f=Math.floor(l()*256),d=1+l()*1.75,h=(.22+l()*.48)*(r%4===0?-1:1);for(let u=-3;u<=3;u++)for(let p=-3;p<=3;p++){const m=Math.max(0,1-(p*p+u*u)/(d*d));o[c(n+p,f+u)]+=h*m*m}}const s=r=>Math.min(255,Math.max(0,Math.round(127.5+145*r)));for(let r=0,n=0;r<256;r++)for(let f=0;f<256;f++,n+=4)a[n]=s(o[c(f-1,r)]-o[c(f+1,r)]),a[n+1]=s(o[c(f,r-1)]-o[c(f,r+1)]),a[n+2]=s(o[c(f,r)]),a[n+3]=255;return{data:a,width:256,height:256}}function un(){const e=ba(),t=dn(),o=new vo(e.data,e.width,e.height);o.magFilter=o.minFilter=Ht,o.needsUpdate=!0;const a=new vo(t.data,t.width,t.height);return a.wrapS=a.wrapT=jt,a.generateMipmaps=!0,a.minFilter=To,a.magFilter=Ht,a.needsUpdate=!0,{energy:o,normal:a}}function hn(){const{data:e,width:t,height:o}=ba(),a=document.createElement("canvas");a.width=t,a.height=o;const i=a.getContext("2d"),l=i.createImageData(t,o);return(c,s,r)=>{const n=p=>[1,3,5].map(m=>r?parseInt(p.slice(m,m+2),16)/255:0),f=n(s.wall),d=n(s.hot),h=n(s.floor),u=1-.36*Math.max(0,f[2]-f[0]);for(let p=0;p<e.length;p+=4){for(let m=0;m<3;m++){const g=Math.sqrt(ya*(rt(e[p]*u)+rt(1.09*e[p+1]*f[m])+rt(1.29*e[p+2]*d[m])+rt(1.3*e[p+3]*h[m]))),y=Math.max(0,g-214);l.data[p+m]=Math.min(g,214)+41*y/(41+y)}l.data[p+3]=255}i.putImageData(l,0,0),c.drawImage(a,0,0,c.canvas.width,c.canvas.height)}}const Ut=[{wall:"#007cff",hot:"#00eaff",floor:"#02ffdd",bounce:[0,.46,1]},{wall:"#9660ff",hot:"#e295ff",floor:"#5974ff",bounce:[.47,.2,1]},{wall:"#aaaaaf",hot:"#ffffff",floor:"#d3e1ff",bounce:[.65,.66,.7]},{wall:"#121315",hot:"#27292e",floor:"#171819",bounce:[.03,.04,.05]}];function Ct(e,t){e.fillStyle=t,e.fillRect(0,0,e.canvas.width,e.canvas.height)}function he(e,t,o,a,i,l,c=1,s=0){e.save(),e.translate(t,o),e.scale(a,i);const r=e.createRadialGradient(0,0,s,0,0,1);r.addColorStop(0,l),r.addColorStop(1,l+"00"),e.fillStyle=r,e.globalAlpha=c,e.fillRect(-1,-1,2,2),e.restore()}let ho;function mo(e,t){if(!ho){const a=Y(j(128)),i=a.createImageData(128,128);let l=1929;for(let c=0;c<i.data.length;c+=4)l=Math.imul(l,1664525)+1013904223>>>0,i.data[c]=i.data[c+1]=i.data[c+2]=l>>>24,i.data[c+3]=255;a.putImageData(i,0,0),ho=a.canvas}const o=e.createPattern(ho,"repeat");o&&(e.save(),e.fillStyle=o,e.globalCompositeOperation="overlay",e.globalAlpha=t/255,e.fillRect(0,0,e.canvas.width,e.canvas.height),e.restore())}async function nt(e){const t=new Image;return t.src=e,await t.decode(),t}const $e=e=>nt(tt(e+".webp"));async function wa(e){return await Promise.all([...e.querySelectorAll("svg")].map(o=>nt("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(o)))))}function qe(e,t){Y(e).drawImage(t,0,0,e.canvas.width,e.canvas.height),Me(e)}async function mn(e,t=!1){const[o,a,i,l,c,s,r,n,f,d,h]=await Promise.all([$e("mousepad").catch(()=>null),$e("paradise-menu").catch(()=>null),wa(e),nt(tt("tampo-ao.png")).catch(()=>null),nt(tt("pad-ao.png")).catch(()=>null),$e("rg121").catch(()=>null),$e("DeskTexture").catch(()=>null),nt(tt("luz.png")).then(ar).catch(()=>{}),t?nt(tt("luz49.png")).catch(()=>null):null,$e("FloorTexture").catch(()=>null),$e("Linho").catch(()=>null),Na]),u=s?j(768,1344):void 0;if(u&&s){qe(u,s),u.levels=t?[]:[j(384,672),j(192,336),j(96,168)];let U=u;for(const G of u.levels)Y(G).drawImage(U.canvas,0,0,G.canvas.width,G.canvas.height),U=G}const p=j(h?h.width:1);h?qe(p,h):Ct(Y(p),"#38393b");const m=t?void 0:lr(p),g=r?j(r.width,r.height):void 0;g&&r&&qe(g,r);let S={pad:o,deskAO:l,padAO:c,floorPhoto:d};const M=!!l;let k=!1,C=i;const T=j(1080,530),L=j(686,476),x=j(1100,650),w=t?null:hn(),D=t?j(1):j(2048,1180),V=t?d?j(1e3):j(285,550):j(1400,1100),X=j(1056,480),O=t?j(Vt.width,Vt.height):j(1160,520),b=t?j(1):j(768,48),B=t?X:j(1056,480),F=t?void 0:j(528,240),_=Array.from({length:5},()=>t?{canvas:$a,revision:0}:j(640)),fe=t?[]:_.map(()=>qa());let ce=-1,De=-1,re,Oe="";function ut(U){C=U,De=-1,qe(L,U[3])}ut(i);function wt(U){if(!S||ce===U)return;const{pad:G,deskAO:ne,padAO:ee,floorPhoto:K}=S;ce=U;const Q=Ut[U];if(!t){const I=Y(D);w?.(I,Q,U!==3),k&&n&&At(I,n.map,"wall",Q.bounce),mo(I,3),Me(D)}const H=Y(V);if(K)t?qe(V,K):hr(H,K);else{H.save(),t&&H.scale(1,.5),Ct(H,"#181a20");for(let I=0;I<(t?5:25);I++){H.fillStyle=["#17181d","#202126","#1c1b20","#1d1c1e","#212329"][I%5],H.fillRect(I*57,0,55,1100);for(let R=0;R<40;R++)H.strokeStyle=R%2?"#03050830":"#9090900e",H.beginPath(),H.moveTo(I*57+R+4,0),H.bezierCurveTo(I*57+R+20,350,I*57+R-5,750,I*57+R+14,1100),H.stroke();H.fillStyle="#090909",H.fillRect(57*I,300+I*99%700,56,2)}H.restore()}if(!t){U!==3&&(H.globalCompositeOperation="lighter",he(H,700,0,482,205,Q.floor,.26),he(H,700,11,439,47,Q.floor,.4,.24)),H.globalCompositeOperation="source-over",he(H,690,154,499,110,"#000000",.34);for(const I of[382,1018])for(const R of[38,232])he(H,I,R,60,33,"#000000",.9)}if(!t&&k&&n&&At(H,n.map,"floor",Q.bounce),K||mo(H,7),Me(V),!t){const I=Y(b),R=I.createLinearGradient(0,0,0,48);R.addColorStop(0,"#76777b"),R.addColorStop(.061,"#e7e6e3"),R.addColorStop(.13,"#b4b5b6"),R.addColorStop(.89,"#88888b"),R.addColorStop(.95,"#555353"),R.addColorStop(1,"#1d1918"),I.fillStyle=R,I.fillRect(0,0,768,48),U!==3&&(I.globalCompositeOperation="lighter",he(I,288,1,201,50,Q.floor,.58,.66),I.globalCompositeOperation="source-over"),I.fillStyle=U===3?"#343339":"#faffff",I.fillRect(700,0,68,48),Me(b)}const z=Y(B);Ct(z,"#16171b"),he(z,260,330,340,260,"#37383c",.83),he(z,940,320,315,294,"#39393c",.96),t||(he(z,500,-15,580,166,Q.wall,.71,.16),he(z,500,-19,533,80,Q.hot,.49,.2),he(z,502,-15,406,32,Q.hot,.7)),!t&&g&&(z.save(),z.translate(1056,0),z.rotate(Math.PI/2),z.globalCompositeOperation="overlay",z.globalAlpha=.52,z.filter="brightness(510%)",z.drawImage(g.canvas,0,0,480,1056),z.restore()),ne&&(z.globalCompositeOperation="multiply",z.drawImage(ne,0,0,1056,480),z.globalCompositeOperation="source-over"),!t&&k&&n&&At(z,n.map,"desk",Q.bounce),mo(z,6),t&&(zt(z),Me(X));const E=Y(O);ir(E,G),E.save(),E.scale(E.canvas.width/1160,E.canvas.height/520),E.globalCompositeOperation="multiply";const oe=E.createLinearGradient(0,0,1130,105);oe.addColorStop(0,"#b0b1b7"),oe.addColorStop(.46,"#eeeef1"),oe.addColorStop(1,"#c4c5c9"),E.fillStyle=oe,E.fillRect(0,0,1160,520),ee&&E.drawImage(ee,0,0,1160,520),E.globalCompositeOperation="source-over",he(E,529,255,288,144,"#000000",ee?.23:.68,.53),he(E,892,243,81,115,"#0a0810",ee?.29:.76,.4),E.restore(),!t&&k&&n&&At(E,n.map,"mousepad",Q.bounce),Me(O),t&&(S=null)}let je=null;async function ht(){return je=await $e("paradise-disponibilidade").catch(()=>null),!!je}function mt(U,G,ne,ee){G!==De&&(qe(T,C[G]),De=G);const K=U?je??a:a??je;if(K!==re){if(K)Y(x).clearRect(0,0,x.canvas.width,x.canvas.height),qe(x,K);else{const z=Y(x);Ct(z,"#122d28"),z.fillStyle="#e4cf9c",z.font="48px Georgia, serif",z.textAlign="center",z.fillText("Hotel Paradise",550,340),Me(x)}re=K}if(t)return;const Q=ee?Math.round(ne*12)/12:0,H=Q+","+ee;H!==Oe&&(Oe=H,fe.forEach((z,E)=>{z.paint(E,Q,{docked:!0,mode:"aurora",paused:!1,zoom:1,exploded:!1,brightness:ee?100:0,color:"#ffffff",reset:0,reduced:!1});const oe=Y(_[E]);oe.drawImage(z.canvas,0,0),ee||(oe.fillStyle=["#08090c25","#08090c40","#08090c35","#08090c46","#08090c07"][E],oe.fillRect(0,0,640,640)),Me(_[E])}))}const N=[];function Mt(U,G,ne,ee,K=!1){if(!F)return!1;const Q=Math.round(U.x*3),H=Math.round(U.y*3),z=Math.round(U.z*3),E=G.elements;let oe=N.length!==9+ne.length||N[0]!==ce||N[1]!==Number(K)||N[2]!==ee||N[3]!==Q||N[4]!==H||N[5]!==z||N[6]!==E[0]||N[7]!==E[1]||N[8]!==E[2];for(let de=0;de<ne.length;de++){const me=ne[de].map.revision;N[de+9]!==me&&(oe=!0,N[de+9]=me)}if(!oe)return!1;N.length=9+ne.length,N[0]=ce,N[1]=Number(K),N[2]=ee,N[3]=Q,N[4]=H,N[5]=z,N[6]=E[0],N[7]=E[1],N[8]=E[2];const I=Y(X),R=Y(F);I.drawImage(B.canvas,0,0),R.clearRect(0,0,528,240);for(const de of ne){if(!ee&&_.includes(de.map))continue;const me=de.points.map(pe=>{const Pe=_.includes(de.map)?pe.clone().applyMatrix4(G):pe,ve=U.y/(U.y+Pe.y);return[(U.x+(Pe.x-U.x)*ve+88)*3,(U.z+(Pe.z-U.z)*ve+40)*3]}),[Ve,ie,to,Qe]=me;if((ie[0]-Ve[0])*(Qe[1]-Ve[1])-(ie[1]-Ve[1])*(Qe[0]-Ve[0])>=0)continue;const kt=(pe,Pe,ve,Ke)=>{R.save(),R.globalAlpha=de.reflect*(K?.57:1),R.beginPath(),R.moveTo(...pe),R.lineTo(...Pe),R.lineTo(...ve),R.closePath(),R.clip(),R.setTransform(Pe[0]-pe[0],Pe[1]-pe[1],ve[0]-pe[0],ve[1]-pe[1],pe[0],pe[1]),Ke&&(R.translate(1,1),R.scale(-1,-1)),R.drawImage(de.map.canvas,0,0,1,1),R.restore()};kt(Ve,ie,Qe,!1),kt(to,Qe,ie,!0)}return I.globalCompositeOperation="lighter",I.filter=K?"none":"blur(6px)",I.drawImage(F.canvas,0,0,1056,480),I.filter="none",ee&&he(I,882,327,107,87,"#7157ff",.28),I.globalCompositeOperation="source-over",zt(I),Me(X),!0}function zt(U){for(const[G,ne,ee,K]of[[-75.4,-28,18,18],[75.4,-28,18,18],[-47,5,30,19],[39,-18,20,9],[-6,-17,16,9],[59,14,13,12],[-3,17,58,27]])t&&G===59||he(U,(G+88)*6,(ne+40)*6,ee*6,K*6,"#000000",M&&G!==59&&G!==-3?.49:.94,.39)}return{field:n,local:n?an(f):void 0,setStudio(U){k=U,t||(ce=-1,N.length=0)},speaker:u,wood:g,floorPhoto:!!d,weave:p,curtain:m,wall:D,desk:X,floor:V,strip:b,mousepad:O,leds:_,mips:T,hotel:x,clinic:L,lights:wt,language:ut,loadAvailability:ht,missingMenu:!a,content:mt,reflect:Mt}}function pn(e){const t=ca(),o=e.find(u=>u.tex?.levels)?.tex,{box:a,group:i,cyl:l,oval:c}=t,s=P(15,.13),r=P(148,.52),n=P(26,.19),f=P(42,.26),d=P(221,.23);a([0,-1.9,0],[176,3.55,80],n);for(const u of[-1,1]){for(const p of[-36,36])a([u*84,-39,p],[3.5,73,3.5],n);a([u*84,-72,0],[3.5,3.5,75],n),i([75.4*u,0,-28],[0,-u*.13,0],()=>{if(o){a([0,19,0],[21.44,37.42,20.6],s),t.plane([0,18.9,10.8],21.6,37.8,te(o,235));return}a([0,19,0],[19.8,37,21],s);for(const p of[-8.6,8.6])a([p,19,10.55],[1.5,36.8,2],r);for(const[p,m]of[[11.3,7.69],[23,1.9],[30.62,4.1]])l([0,p,11],m,1.1,p>25?r:f,[q/2,0,0],m,16),l([0,p,11.5],m*.87,.25,s,[q/2,0,0],m*.87,16),c([0,p,11.65],[m*.39,m*.39,m*.08],n,void 0,8);a([0,30.62,12],[7.67,.24,.3],r)})}a([-3,.15,17],[89,.3,40],s),a([-2,34.3,-35.3],[75.8,38.9,2.65],s),i([-47,.34,5],[0,.135,0],()=>{a([0,.42,0],[36,.84,24.4],r),a([0,.88,-3.975],[31.55,.1,10.53],s),a([0,.85,6.37],[16.62,.03,9.54],f),i([0,1.3,-11.7],[-.26,0,0],()=>a([0,11.56,-.192],[36.2,23.55,.45],s))}),i([39,.16,-16],[-.215,-.235,0],()=>a([0,9.9,-.5],[28.6,20,1.08],s)),i(ma,[0,pa,0],()=>{a([0,.5,0],[Gt+.8,1.06,wo+.8],d),a([0,1.77,0],[Gt,1.5,wo],d,0,[.063,0,0])}),c([21,1.9,15],[3.12,1.8,6.14],d,[0,-.13,0],12),a([-6,.41,-17],[23.6,.8,10],n),c([-6,2,-17],[8.5,1.4,2],f,void 0,8);for(const u of[-12,0])l([u,2,-17],1.28,6.5,s,[q/2,0,0],1.28,8);i(Yt,[0,-.91,0],()=>a([0,0,0],[14,14,14],n),"led"),i([43.84,0,74],[0,.48,0],()=>{a([0,-32,0],[53,10,54],n,3.3),c([0,1,21],[25,36,6],n,[.114,0,0],12),a([0,36,25],[28,34,8],n,3.8);for(const u of[-1,1])a([u*32,-9,-4],[10,4,23],n),a([u*32,-25,-4],[4,29,5],f);a([0,-53,0],[6,29,6],f);for(let u=0;u<5;u++)i([0,-63,0],[0,2*u*q/5,0],()=>{a([0,-1,16],[5,4,33],n,0,[.16,0,0]),a([0,-9,33],[5,7,5],s)})},"chair");const h=e.filter(u=>u.lit&&!u.tex?.levels).map(u=>{if(!u.draftIndices)return u;const p=new He;for(const[m,g]of Object.entries(u.geo.attributes))p.setAttribute(m,g);return p.setIndex(u.draftIndices),{...u,geo:p}});return[...t.finish(),...h]}async function vn(e){const{scene:t}=await new Za().setMeshoptDecoder(Fa).parseAsync(e,"");t.updateMatrixWorld(!0);const o=[];if(t.traverse(a=>{if(!(a instanceof Lo))return;const i=a.material;if(!(i instanceof Ea)||!a.geometry.attributes.color)throw Error("GLB sem material ou AO");let l=a;for(;l.parent&&!l.userData.layer;)l=l.parent;const c=l.userData.layer;if(!["chair","led","fixed"].includes(c))throw Error("Camada inválida");const s=i.color.clone().convertLinearToSRGB().r*255,r=Math.max(.02,(.87-i.roughness)/.84)*(1+.055*i.metalness),n=l.userData.panel==="rg121";if(n&&!a.geometry.attributes.uv)throw Error("RG121 sem coordenadas UV");o.push({mesh:a,layer:c,acoustic:n,level:s,gloss:r,metal:i.metalness,rough:i.roughness})}),new Set(o.map(a=>a.layer)).size!==3)throw Error("Cena incompleta");return(a,i)=>{const l=new Fe().makeScale(100,100,100);for(const{mesh:c,layer:s,acoustic:r,level:n,gloss:f,metal:d,rough:h}of o)a.group([0,0,0],[0,0,0],()=>{a.put(c.geometry,r&&i?te(i,244):{...P(n,f),metal:d,rough:h},new Fe().multiplyMatrices(l,c.matrixWorld),!0)},s),c.geometry.dispose(),c.material.dispose();t.clear(),o.length=0}}async function gn(){try{const e=await fetch(tt("laboratorio.glb"),{signal:AbortSignal.timeout?.(12e3)});if(!e.ok)throw Error(String(e.status));return await vn(await e.arrayBuffer())}catch(e){return console.warn("Usando a geometria procedural de reserva.",e),null}}const xn=new Ua(-1,1,1,-1,0,1);class yn extends He{constructor(){super(),this.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ae([0,2,0,0,2,0],2))}}const bn=new yn;class wn{constructor(t){this._mesh=new Lo(bn,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xn)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}function Ma(e,t,o){const a=o==="strip"?"stripPower * step(.91, coords.x)":o==="diode"?"uOn * emitter(grid(coords),uSide).a * smoothstep(.50,.93,max(c.r,max(c.g,c.b)))":"0.";e.uniforms.cameraOptics=t,e.fragmentShader=`
#define main roomSurface
${e.fragmentShader}
#undef main
uniform vec4 cameraOptics;
void main(){
  roomSurface();
  vec3 c=max(gl_FragColor.rgb,vec3(0.));
  // The room shaders already output display RGB. Apply a small exposure
  // lift in approximate linear light, with a shoulder on very bright colours.
  ${o==="display"?"":`
  vec3 linearRGB=c*c;
  vec3 exposed=linearRGB*1.12;
  vec3 excess=max(exposed-.72,vec3(0.));
  c=sqrt(min(exposed,vec3(.72))+excess/(1.+2.2*excess));
  float mid=dot(c,vec3(.2126,.7152,.0722));
  c*=1.+.115*(mid-.36)*(1.-min(mid,1.));
  vec2 p=gl_FragCoord.xy*cameraOptics.zw*2.-1.;
  c*=1.-.058*smoothstep(.58,1.95,dot(p,p));`}
  // Reciprocal clip W is inverse axial distance for a perspective camera.
  // A wide focal band keeps the whole object readable, even on a slant.
  float delta=cameraOptics.x*gl_FragCoord.w-1.;
  float coc=cameraOptics.y*smoothstep(.115,.50,abs(delta)*(delta>0. ? .58 : 1.));
  float power=${a};
  gl_FragColor=vec4(c,power>0.? .25*(1.-power) : 1.-.5*coc);
}`}const Mn=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,zn=`
uniform sampler2D frameTex;
void main(){
  ivec2 base=ivec2(gl_FragCoord.xy)*4;
  ivec2 end=textureSize(frameTex,0)-1;
  vec3 sum=vec3(0.);
  for(int y=0;y<4;++y)for(int x=0;x<4;++x){
    vec4 s=texelFetch(frameTex,min(base+ivec2(x,y),end),0);
    sum+=s.rgb*max(0.,1.-4.*s.a);
  }
  gl_FragColor=vec4(sum/16.,1.);
}`,kn=`
uniform sampler2D frameTex, glowTex;
varying vec2 vUv;
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 edgeAA(vec3 center,vec2 px){
  float n=luma(textureLod(frameTex,vUv+vec2(0.,px.y),0.).rgb);
  float s=luma(textureLod(frameTex,vUv-vec2(0.,px.y),0.).rgb);
  float e=luma(textureLod(frameTex,vUv+vec2(px.x,0.),0.).rgb);
  float w=luma(textureLod(frameTex,vUv-vec2(px.x,0.),0.).rgb);
  float hi=max(max(n,s),max(w,e)),lo=min(min(n,s),min(w,e));
  float contrast=hi-lo;
  if(contrast<max(.045,.14*hi))return center;
  // Filter along the tangent, not across a sill or a line of text.
  vec2 dir=vec2(n-s,w-e);
  vec2 stepUV=px*dir/(max(abs(dir.x),abs(dir.y))+.001);
  vec3 pair=.5*(textureLod(frameTex,vUv-.72*stepUV,0.).rgb+
                textureLod(frameTex,vUv+.72*stepUV,0.).rgb);
  vec3 span=.5*pair+.25*(textureLod(frameTex,vUv-1.6*stepUV,0.).rgb+
                        textureLod(frameTex,vUv+1.6*stepUV,0.).rgb);
  float test=luma(span);
  if(test>=lo && test<=hi)pair=span;
  float blend=smoothstep(.04,.58,abs(luma(center)-.25*(n+s+e+w))/contrast);
  return mix(center,pair,.28+.48*blend);
}
vec3 defocus(vec3 center,vec2 px,float coc){
  // Two staggered rings. Reject in-focus neighbours to avoid bright
  // fringes from the laptop or key caps bleeding into the background.
  vec2 r=px*coc*clamp(0.0047/px.y,2.,7.);
  vec2 d=vec2(1.,0.);
  vec3 sum=center;
  float count=1.;
  for(int i=0;i<12;++i){
    vec4 s=textureLod(frameTex,vUv+r*d*(i%2==0?.49:1.),0.);
    float weight=smoothstep(.0,.18,1.-s.a);
    sum+=s.rgb*weight;
    count+=weight;
    d=mat2(.866025,.5,-.5,.866025)*d;
  }
  return sum/count;
}
void main(){
  vec2 px=1./vec2(textureSize(frameTex,0));
  vec4 sample0=texture2D(frameTex,vUv);
  float coc=sample0.a<.4?0.:2.*(1.-sample0.a);
  vec3 c=coc>.15 ? defocus(sample0.rgb,px,coc) : edgeAA(sample0.rgb,px);
  vec3 halo=.36*textureLod(glowTex,vUv,.8).rgb+.49*textureLod(glowTex,vUv,2.25).rgb;
  gl_FragColor=vec4(c+halo*(1.-c),1.);
}`;function Sn(){const e=new Vo(1,1,{resolveDepthBuffer:!1}),t=new Vo(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:To}),o=n=>new Rt({uniforms:{frameTex:{value:e.texture},glowTex:{value:t.texture}},vertexShader:Mn,fragmentShader:n,depthTest:!1,depthWrite:!1}),a=o(zn),i=o(kn),l=new wn(a);let c=!1,s=!1;function r(){c&&(e.dispose(),t.dispose(),c=!1)}return{begin(n,f,d,h){if(!f||s)return r(),!1;const u=!c||e.width!==d||e.height!==h;if(e.setSize(d,h),t.setSize(Math.ceil(d/4),Math.ceil(h/4)),u){c=!0;const p=n.getContext();for(const m of[t,e])if(n.setRenderTarget(m),p.checkFramebufferStatus(p.FRAMEBUFFER)!==p.FRAMEBUFFER_COMPLETE)return n.setRenderTarget(null),s=!0,r(),!1}else n.setRenderTarget(e);return!0},resolve(n){n.setRenderTarget(t),l.material=a,l.render(n),n.setRenderTarget(null),l.material=i,l.render(n)},dispose(){r(),l.dispose(),a.dispose(),i.dispose()}}}function _t({points:[e,t,,o],reflect:a}){const i=t.clone().sub(e),l=o.clone().sub(e),c=new Se().crossVectors(l,i).normalize();return i.divideScalar(i.lengthSq()),l.divideScalar(l.lengthSq()),new Fe().set(i.x,i.y,i.z,-i.dot(e),l.x,l.y,l.z,-l.dot(e),c.x,c.y,c.z,-c.dot(e),0,0,0,a)}function Tn(e){const t=new go().setFromMatrix4(_t(e)),o=t.elements;for(let a=0;a<2;a++){const i=(a===0?1:-1)/Math.hypot(o[a],o[a+3],o[a+6]);o[a]*=i,o[a+3]*=i,o[a+6]*=i}return t}const Ln=`
attribute vec3 color;
#ifdef PARQUET
attribute vec3 joint;
varying vec3 board;
#endif
varying vec2 coords;
varying vec3 rgb;
varying vec3 pos;
void main(){
  #ifdef PARQUET
  board=joint;
  #endif
  coords=uv;rgb=color;
  #ifdef WALL_BATCH
  if(uv.x>1.5) rgb=normal;
  #endif
  #ifdef PAD_BATCH
    // The raised hem catches a highlight from the room and the LED return.
    float roll=1.-normal.y;
    rgb=vec3(.74+.26*normal.y+.18*dot(normal.xz,vec2(-.6,.8)),roll,normal.z);
  #endif
  pos=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;function Jt(e){const[t,o]=fa[e];return"vec2("+t+".,"+o+".)"}const bt=`
${ln}
varying vec2 coords;
varying vec3 rgb;
varying vec3 pos;
uniform sampler2D uMap;
uniform vec3 wallHue,hotHue,floorHue;
uniform float stripPower;
uniform sampler2D lightField;
vec3 transfer(vec2 uv,vec2 range) {
  // Stay half a texel away from the other surfaces and packed vertex data.
  vec2 size=vec2(640.,range.y);
  vec2 p=clamp(uv*size,vec2(.5),size-.5);
  return texture2D(lightField,(p+vec2(0.,range.x))/vec2(640.,1224.)).rgb;
}
vec3 illuminate(vec3 base,vec3 baked, float depth,float strength){
  float visibility=mix(1.,baked.r,depth);
  vec3 blue=stripPower*wallHue*baked.g*strength;
  vec3 fill=vec3(.041,.046,.059)*baked.b;
  return visibility*(base+blue+fill);
}
float halo(vec2 p,vec2 radius,float inner){
  return clamp((1.-length(p/radius))/(1.-inner),0.,1.);
}
float noiseAt(vec2 k){return fract(52.982*fract(dot(k,vec2(.06711,.005837))))-.5;}
`,An=bt+`
uniform sampler2D rollerTex, wallSources;
uniform sampler2D linenTex;
vec3 linen(){
  vec2 st=coords-vec2(2.,0.);
  vec2 cm=st*vec2(144.,222.55);
  vec2 texel=st*vec2(${Bt[0]}.,${Bt[1]}.);
  // Fade yarn contrast before the weave reaches the pixel grid.
  vec2 footprint=fwidth(texel)*155.;
  float distant=smoothstep(.12,.76,max(footprint.x,footprint.y));
  vec3 yarn=texture2D(linenTex,texel,.25).rgb;
  yarn=mix(yarn,vec3(.218,.22,.227),.08+.65*distant);
  vec3 n=normalize(rgb);
  vec3 eye=normalize(cameraPosition-pos);
  float facing=clamp(dot(eye,n),0.,1.);
  float crest=smoothstep(-40.5,-31.8,pos.z);
  float direct=max(0.,dot(n,normalize(vec3(-.75,.55,.64))));
  float ambient=.32+.35*crest;
  float rim=(1.-facing)*(1.-facing)*(.10+.14*crest);
  // Folded edges, with thread disappearing below a pixel at desk distance.
  vec2 gap=min(cm,vec2(144.,222.55)-cm);
  float edge=min(gap.x-1.55,min(cm.y-5.1,222.55-cm.y-6.7));
  float width=max(.02,fwidth(edge));
  float line=1.-smoothstep(.04,.09+width,abs(edge));
  float thread=.5+.5*cos(20.*(gap.x<2.?cm.y:cm.x));
  float seam=1.-.088*(1.-smoothstep(-.3,.3,edge))
    -line*(.53-.23*thread)*(1.-smoothstep(.05,.36,width));
  float contact=smoothstep(-76.,-67.,pos.y)*(1.-smoothstep(143.,149.,pos.y));
  vec3 base=yarn*(ambient+.49*direct+rim)*seam*(.67+.33*contact);
  float spill=exp(-max(0.,pos.x-90.)*.077);
  vec3 reflected=wallHue*.23*exp(-abs(pos.y)*.036)
      +hotHue*.33*exp(-abs(pos.y)*.16)
      +floorHue*.96*exp(-abs(pos.y+70.3)*.105);
  return base+yarn*reflected*spill*stripPower*(.78-.55*n.x);
}
void main(){
  if(coords.x>1.5){gl_FragColor=vec4(linen(),1.);return;}
  bool side=coords.x>1800./2048.;
  // Base coat and roughness are independent of the lamp colour. The
  // normal is in physical units, so zooming does not move the stipple.
  vec2 wallCm=vec2(side ? pos.z : pos.x,pos.y);
  vec3 finish=texture2D(rollerTex,wallCm/30.72).rgb-.5;
  vec2 slope=finish.rg*.13;
  float rough=clamp(.89+finish.b*.16,.82,.96);
  vec4 light=texture2D(wallSources,coords);
  vec3 field=vec3(1.,0.,0.);
  if(studioLight>.5 && !side)
    field=transfer(vec2(pos.x/268.+.5,(92.-pos.y)/168.),${Jt("wall")});
  float visible=.32+.68*field.r;
  // Preserve the darker ambient fill of the saturated LED presets.
  float ambient=1.-.36*stripPower*max(0.,wallHue.b-wallHue.r);
  float key=light.r*ambient*visible*(1.+dot(vec2(-.65,.61),slope));
  float fromDesk=1.-slope.y*clamp(pos.y*.25,-1.,1.)*2.6;
  float fromFloor=1.-slope.y*clamp((pos.y+70.3)*.25,-1.,1.)*2.6;
  // Combine the three coloured sources in approximate linear light.
  vec3 monitor=wallHue*light.g*1.09*fromDesk;
  vec3 desk=hotHue*light.b*1.29*fromDesk;
  vec3 baseboard=floorHue*light.a*1.30*fromFloor;
  vec3 flux=(monitor*monitor+desk*desk+baseboard*baseboard)*stripPower;
  float ao=mix(.47,1.,field.r);
  vec3 energy=vec3(key*key)+flux*ao;
  energy+=vec3(.019,.023,.032)*field.b*visible;
  // Broad, low-intensity highlight from matte paint at oblique angles.
  vec3 v=normalize(cameraPosition-pos);
  vec3 n=normalize(side ? vec3(-sign(pos.x),slope.y,slope.x) : vec3(slope,1.));
  float rim=1.-clamp(dot(n,v),0.,1.);
  energy+=key*(1.-rough)*(.03+.17*rim*rim);
  if(relight>.5 && !side){
    vec3 local=returnLight(vec2(pos.x/268.+.5,(92.-pos.y)/168.),${Zt("wall")});
    energy+=.022*local.b*vec3(1.,.94,.86);
    energy*=.43+.57*local.r;
    // A wider secondary halo from both strips, independent of the screens.
    energy+=stripPower*visible*(wallHue*wallHue*.118*light.g+floorHue*floorHue*.115*light.a);
  }
  vec3 color=sqrt(energy*${ya});
  vec3 bright=max(vec3(0.),color-.84);
  color=min(color,vec3(.84))+.16*bright/(.16+bright);
  gl_FragColor=vec4(color+.0035*noiseAt(floor(wallCm*5.)),1.);
}`,Pn=bt+`
void main(){
  if(coords.x>.91){
    vec3 tint=pos.y< -60.?floorHue:pos.y>1.?vec3(1.):hotHue;
    gl_FragColor=vec4(mix(vec3(.15),mix(tint,vec3(1.),.82),stripPower),1.);
    return;
  }
  // Profile in cm. The strip ends at the back wall, before the side returns.
  float h=pos.y+76.;
  float along=coords.x<.75?1.:0.;
  float bevel=smoothstep(5.15,5.49,h);
  float edge=smoothstep(.1,.38,h);
  float corner=smoothstep(0.,16.,along>.5?178.6-abs(pos.x):pos.z+42.55);
  float base=(.48+.10*h/5.52+.19*bevel)*(.69+.31*corner);
  float light=along*stripPower*(1.-smoothstep(100.,109.+(5.6-h),abs(pos.x)));
  vec3 c=vec3(base)*vec3(1.,1.,1.015)*(1.-light*.38);
  c+=floorHue*light*(.13+.54*exp(-.45*(5.52-h)));
  c*=.22+.78*edge;
  c*=1.-.22*smoothstep(5.47,5.52,h);
  gl_FragColor=vec4(c+.007*noiseAt(floor(pos.xy*7.)),1.);
}`,Cn=bt+`
uniform float chairShift;
uniform vec3 chairLocation;
#ifdef PARQUET
varying vec3 board;
#endif
void main(){
  vec2 cm=vec2(pos.x,pos.z+44.);
  float on=stripPower*(1.-smoothstep(97.,110.+.49*cm.y,abs(cm.x)));
  float distanceToWall=max(0.,cm.y-1.47);
  vec3 field=vec3(1.,0.,0.);
  if(studioLight>.5)field=transfer(vec2(pos.x/268.+.5,cm.y/89.),${Jt("floor")});
  #ifdef PARQUET
  vec3 grain=texture2D(uMap,coords).rgb;
  float luma=dot(grain,vec3(.26,.64,.10));
  // Resolve narrow seams with a screen-space filter, including grazing views.
  vec2 scale=vec2(board.z*.5,6.);
  vec2 edges=(1.-abs(board.xy))*scale;
  vec2 pixel=max(fwidth(board.xy)*scale,vec2(.018));
  vec2 joint=1.-smoothstep(vec2(.0),.105+.56*pixel,edges);
  joint*=min(vec2(1.),.16/pixel);
  float inset=max(joint.x,joint.y);
  vec3 wood=mix(vec3(luma),grain,.84);
  float warm=.72+.09*smoothstep(0.,90.,cm.y);
  vec3 c=wood*warm;
  float satin=clamp(.42+.20*(.53-luma),.33,.54);
  #else
  vec3 c=texture2D(uMap,coords*vec2(1400./285.,1.)).rgb;
  float satin=.45;
  float inset=0.;
  #endif
  float shadow=1.-.26*halo(cm-vec2(0.,48.),vec2(130.,53.),0.);
  vec2 legs=abs(cm-vec2(0.,44.))-vec2(84.,36.);
  shadow*=1.-.86*halo(legs,vec2(10.,10.),.14);
  float contact=(1.-smoothstep(85.,100.,chairShift))*halo(pos.xz-chairLocation.xz,vec2(40.,39.),.11);
  shadow*=1.-.71*contact;
  vec2 d=pos.xz-chairLocation.xz;
  if(chairShift<99.9&&dot(d,d)<1764.){
    // Nearest of the five wheel contacts, in chair coordinates.
    float a=atan(d.x,d.y)-chairLocation.y;
    a=mod(a+.62831853,1.25663706)-.62831853;
    vec2 wheel=length(d)*vec2(sin(a),cos(a))-vec2(0.,33.6);
    shadow*=1.-.76*halo(wheel,vec2(3.3,2.4),.13);
  }
  c*=shadow*(.27+.73*field.r);
  c+=field.b*vec3(.029,.03,.036);
  // A broad dielectric highlight and the blurred mirror image of the LED.
  vec3 view=normalize(cameraPosition-pos);
  float rim=pow(1.-max(view.y,0.),4.);
  vec3 floorNormal=vec3(0.,1.,0.);
  if(relight>.5){
    vec3 finish=texture2D(detailTex,cm*vec2(.028,.103)).rgb-.5;
    floorNormal=normalize(vec3(.052*finish.r,1.,.104*finish.g));
    satin=clamp(satin+.19*finish.b,.27,.68);
  }
  vec3 r=reflect(-view,floorNormal);
  float sky=smoothstep(.61,1.,dot(r,normalize(vec3(-.44,.66,-.59))));
  c+=vec3(.87,.91,1.)*(.026+.095*sky)*(.42+rim)*(1.-satin)*field.r;
  float wash=on*(.50*exp(-distanceToWall*.086)+.135*exp(-distanceToWall*.029));
  vec2 mirror=cm-view.xz*(5.7/max(.065,view.y));
  float along=1.-smoothstep(98.,109.,abs(mirror.x));
  float spread=1.2+12.*satin;
  float reflection=stripPower*along*exp(-pow(abs(mirror.y-1.5)/spread,2.));
  // Cool light near the LED reveals the grain between matte and satin bands.
  c*=1.-.28*wash;
  c+=floorHue*(wash*(.23+.66*c)+reflection*(.105+rim*.55))*(.6+.4*field.r)*shadow;
  c*=.57+.43*smoothstep(0.,2.8,min(distanceToWall,178.53-abs(pos.x)));
  if(relight>.5){
    vec3 local=returnLight(vec2(pos.x/268.+.5,cm.y/89.),${Zt("floor")});
    c+=shadow*.041*local.b*vec3(1.,.87,.73);
    float shine=exp(-abs(mirror.y-1.5+floorNormal.z*19.)/(.4+5.*satin));
    c+=shadow*stripPower*floorHue*(.097*local.g+.26*shine*along*(1.-satin));
    c*=.53+.47*local.r;
  }
  c*=1.-.53*inset;
  gl_FragColor=vec4(c,1.);
}`,Ro=`
uniform mat3 cubeBasis;
uniform vec3 cubeCenter;
uniform vec3 flux[4];
uniform float uOn;
vec3 cubeLight(vec3 world){
  vec3 p=cubeBasis*(world-cubeCenter);
  vec2 w=p.xz/max(1.,abs(p.x)+abs(p.z));
  vec3 source=max(w.y,0.)*flux[0]+max(-w.x,0.)*flux[1]+max(-w.y,0.)*flux[2]+max(w.x,0.)*flux[3];
  return source*max(0.,1.-dot(p,p)*.00029)/(1.+dot(p,p)*.004);
}`,Rn=bt+Ro+`
void main(){
 vec3 c=texture2D(uMap,coords).rgb;
 if(studioLight>.5){
   vec3 field=transfer(coords,${Jt("mousepad")});
   c=illuminate(c,field,.78,.102);
   float edge=1.-clamp(normalize(cameraPosition-pos).y,0.,1.);
   c+=edge*edge*.052*field.r;
   if(relight>.5){
     vec3 screen,local;
     localLight(coords,${Zt("mousepad")},screen,local);
     // Same detail lookup as the other materials. Mips remove subpixel
     // threads without evaluating two sine waves per fragment.
     vec4 thread=texture2D(detailTex,pos.xz/3.2)-.5;
     vec3 light=screen*.41+.047*local.b+stripPower*wallHue*.22*local.g;
     c=c*(.90+.052*thread.b+.155*thread.a)+light*(.23+.65*c);
     // Narrow foot contact on the woven surface, underneath the soft penumbra.
     vec2 key=abs(mat2(.9994,-.034,.034,.9994)*(pos.xz-vec2(-7.,16.)))-vec2(15.6,5.22);
     float keyEdge=length(max(key,vec2(0.)))+min(max(key.x,key.y),0.);
     vec2 mouse=mat2(.9916,-.1296,.1296,.9916)*(pos.xz-vec2(21.,15.));
     float foot=min(keyEdge,(length(mouse/vec2(3.05,5.94))-1.)*3.5);
     c*=(.31+.69*local.r)*(.53+.47*smoothstep(-.18,.83,foot));
   }
 }
 c=c*rgb.r+rgb.g*(.015+stripPower*wallHue*(.04-.025*rgb.b));
 if(uOn>.5) c+=cubeLight(pos)*(.13+.4*c);
 gl_FragColor=vec4(c,1.);
}`,Fn=bt+Ro+Ga+`
uniform sampler2D monitorTex,notebookTex,tabletTex;
uniform mat4 monitorFrame,notebookFrame,tabletFrame;
uniform sampler2D woodTex;

vec3 screenRay(mat4 basis, sampler2D image,vec3 ray){
  vec4 origin=basis*vec4(pos,1.);
  vec3 delta=mat3(basis)*ray;
  if(delta.z>=-.001||origin.z<=0.)return vec3(0.);
  float t=-origin.z/delta.z;
  vec2 uv=origin.xy+t*delta.xy;
  vec2 edge=abs(uv-.5);
  if(max(edge.x,edge.y)>.57)return vec3(0.);
  float fading=1.-smoothstep(.44,.57,max(edge.x,edge.y));
  // Mip-filtered reflection gets softer as the virtual image moves away.
  vec3 c=textureLod(image,clamp(uv,0.,1.),clamp(4.45+t*.027,4.5,7.5)).rgb;
  return c*origin.w*fading/(1.+.011*t);
}

// Ray against the four side faces in the rotating cube's local frame.
// A ray from the desktop cannot see the luminous top through the base.
vec3 cubeRay(vec3 p,vec3 ray){
  vec3 r=cubeBasis*ray;
  vec2 inv=vec2(r.x>=0.?1.:-1.,r.z>=0.?1.:-1.)/max(abs(r.xz),vec2(.00001));
  vec2 entry=(-p.xz-sign(inv)*7.12)*inv;
  float t=max(entry.x,entry.y);
  if(t<=0.||t>130.)return vec3(0.);
  vec3 q=p+t*r;
  bool side=entry.x>entry.y;
  float x=side?-sign(q.x)*q.z:sign(q.z)*q.x;
  vec2 uv=vec2(x/12.72,-q.y/12.95)+.5;
  vec2 edge=abs(uv-.5);
  if(max(edge.x,edge.y)>.54)return vec3(0.);
  int index=side?(q.x<0.?1:3):(q.z<0.?2:0);
  vec2 cell=grid(uv);
  vec4 color=emitter(cell,index);
  float dotGlow=exp2(-6.*dot(fract(cell)-.5,fract(cell)-.5));
  float mask=1.-smoothstep(.44,.54,max(edge.x,edge.y));
  return mix(flux[index],color.rgb*color.a,.32+.56*dotGlow)*mask*(.48+.52*dotGlow)/(1.+.032*t);
}
void main(){
  vec2 d=coords*vec2(1056.,480.)-vec2(500.,0.);
  vec3 base=texture2D(uMap,coords).rgb;
  float ao=smoothstep(.01,.09,base.g);
  // The source runs vertically. A single rotated print spans the 176 × 80 cm desk.
  // Keep the AO and the grain separate so deep knots never erase the reflections.
  float rough=.0;
  vec3 normal=vec3(0.,1.,0.);
  if(timber>.5){
    vec2 tex=vec2(coords.y,1.-coords.x);
    vec3 fiber=texture2D(woodTex,tex).rgb;
    float h=fiber.g;
    vec2 stepUV=1./vec2(textureSize(woodTex,0));
    float dx=texture2D(woodTex,tex-vec2(0.,stepUV.y)).g-h;
    float dz=texture2D(woodTex,tex+vec2(stepUV.x,0.)).g-h;
    normal=normalize(vec3(-dx*.18,1.,-dz*.24));
    rough=clamp((.091-h)*3.5,-.23,.23);
    if(relight>.5){
      vec3 grain=texture2D(detailTex,pos.xz*vec2(.022,.098)).rgb-.5;
      normal=normalize(vec3(-dx*.34+.016*grain.r,1.,-dz*.49+.039*grain.g));
      rough=clamp(rough+grain.b*.25,-.26,.36);
    }
    base*=clamp(.54+5.6*fiber,vec3(.52),vec3(1.7));
  }
  vec3 c=mix(base,wallHue,.71*halo(d+vec2(0,15),vec2(580,166),.16)*ao);
  c=mix(c,hotHue,.49*halo(d+vec2(0,19),vec2(533,80),.2)*ao);
  c=mix(c,hotHue,.7*halo(d+vec2(-2,15),vec2(406,32),0.)*ao);
  if(studioLight>.5){
    vec3 field=transfer(coords,${Jt("desk")});
    c=illuminate(c,field,.82,.14);
    ao*=mix(.25,1.,field.r);
  }
  vec3 p=cubeBasis*(pos-cubeCenter);
  vec2 border=abs(p.xz)-vec2(6.35);
  float shadow=1.-smoothstep(-1.,4.8,length(max(border,0.))+min(max(border.x,border.y),0.));
  vec3 eye=normalize(cameraPosition-pos);
  vec3 ray=reflect(-eye,normal);
  float fresnel=.18+1.75*pow(1.-clamp(eye.y,0.,1.),3.);
  fresnel*=1.-rough;
  if(timber>.5){
    float highlight=pow(max(dot(normalize(eye+normalize(vec3(.45,.72,-.58))),normal),0.),26.);
    c+=vec3(.034,.036,.043)*highlight*ao*(1.-rough);
  }
  vec3 reflected=screenRay(monitorFrame,monitorTex,ray)+screenRay(notebookFrame,notebookTex,ray)
    +screenRay(tabletFrame,tabletTex,ray);
  if(uOn>.5){
    reflected+=.58*cubeRay(p,ray);
    c+=.63*cubeLight(pos);
  }
  if(studioLight>.5){
    vec2 footprint=abs(p.xz-vec2(.53,-.42))-vec2(6.8);
    float tight=1.-smoothstep(.0,1.55,length(max(footprint,vec2(0.))));
    float penumbra=1.-smoothstep(.0,7.,length(max(footprint-vec2(.6),vec2(0.))));
    shadow=max(shadow,.55*tight+.36*penumbra);
  }
  if(relight>.5){
    vec3 screen,local;
    localLight(coords,${Zt("desk")},screen,local);
    float visibility=.32+.68*local.r;
    c+=ao*(screen*.264+vec3(.043,.038,.035)*local.b+stripPower*wallHue*.178*local.g);
    // Blurred strip across the back rim of the desk, with a narrow grazing core.
    float across=abs(ray.y*(40.+pos.z)+2.7*ray.z);
    float weight=exp(-across/(1.54+1.85*rough));
    c+=ao*stripPower*hotHue*weight*(.083+.23*fresnel)*(1.-rough);
    c*=visibility;
    ao*=visibility;
    // View-dependent dielectric highlight along the grain.
    float env=pow(max(0.,dot(ray,normalize(vec3(-.57,.48,-.67)))),8.);
    if(timber>.5)c+=vec3(.063,.068,.077)*env*(1.-rough)*ao;
    fresnel*=1.29;
  }
  c=(c+reflected*fresnel*ao)*(1.-.78*shadow);
  gl_FragColor=vec4(c,1.);
}`,In=`
${Xt}
#ifdef LOCAL_TRANSFER
attribute vec3 screens,response;
#endif
uniform float stripPower;
uniform vec3 floorHue;
varying vec4 localTint;
varying vec3 surfacePos;
attribute vec2 finish;
attribute vec4 substrate;
#ifdef STATIC_TRANSFER
attribute vec3 transport;
#endif
varying vec4 physical;
varying vec3 field, worldN, worldV, spill;
uniform vec3 bounce;
${Ro}
varying vec3 rgb;
void main(){
  vec3 p=(modelMatrix*vec4(position,1.)).xyz;
  vec3 n=normalize(mat3(modelMatrix)*normal);
  surfacePos=position;
  localTint=vec4(0.,0.,0.,1.);
  if(relight>.5){
    #ifdef LOCAL_TRANSFER
    vec3 leds=mix(floorHue,bounce,smoothstep(-55.,-20.,p.y));
    vec3 fill=displayFill(screens)*.41+vec3(.082,.077,.072)*response.b;
    fill+=stripPower*leds*response.g*.30;
    localTint=vec4(fill,response.r);
    #else
    // The chair and cube rotate, so use distance and incidence in world space.
    vec3 dir=vec3(-2.,34.,-33.)-p;
    vec3 fill=monitorLight*(.19*max(dot(n,normalize(dir)),0.)/(1.+dot(dir,dir)*.00024));
    float band=exp(-abs(p.z+40.)*.027)*exp(-abs(p.y+70.)*.044);
    localTint.rgb=fill+stripPower*floorHue*band*.22;
    #endif
  }
  worldV=cameraPosition-p;
  worldN=n;
  physical=substrate;
  #ifdef STATIC_TRANSFER
  field=transport;
  #else
  field=vec3(1.,0.,0.);
  #endif
  vec3 eye=normalize(worldV);
  float edge=1.-max(0.,dot(n,eye));
  float edge2=edge*edge;
  vec3 light=vec3(0.);
  if(uOn>.5){
    vec3 toCube=cubeCenter-p;
    float visible=step(8.1,length(toCube));
    float diffuse=max(dot(n,normalize(toCube)),0.);
    light=cubeLight(p)*visible*(.08+.32*diffuse)*(.45+finish.x/255.);
  }
  spill=light;
  if(studioLight>.5){
    rgb=vec3(0.);
    float back=clamp(1.-abs(p.z+39.)*.017,0.,1.);
    float apron=back*max(0.,1.-abs(p.y-3.)*.019);
    float kick=back*max(0.,1.-abs(p.y+70.)*.026);
    spill+=bounce*(apron+.72*kick)*(.012+.145*max(0.,-n.z)+.048*edge2);
  }else{
    // Only the fallback without a valid light field uses per-vertex highlights.
    float d=.26+.13*n.y+.57*max(0.,dot(n,vec3(-.47,.72,.51)))
      +.26*max(0.,dot(n,vec3(.84,.28,.45)));
    vec3 r=reflect(-eye,n);
    float softbox=max(0.,dot(r,vec3(-.51,.78,.34)));
    float strip=max(0.,dot(r,vec3(.88,.28,.38)));
    float gloss=finish.y;
    float sheen=gloss*(38.*edge2+156.*pow(softbox,16.)+187.*pow(strip,24.)+
      36.*max(0.,n.y)+94.*max(0.,.19-abs(r.x+.21)));
    float blue=(.22+gloss+finish.x/180.)*max(0.,1.-abs(p.z+36.)*.012)
      *max(0.,1.-abs(p.y-4.)*.014)*(16.+74.*max(0.,-n.z)+36.*edge2);
    rgb=(vec3(finish.x*d+sheen)+blue*bounce)/255.+light;
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Dn=`
uniform float stripPower;
uniform vec3 floorHue;
uniform sampler2D detailTex;
varying vec4 localTint;
varying vec3 surfacePos;
uniform vec3 bounce;
varying vec3 rgb, field, worldN, worldV, spill;
varying vec4 physical;
float fifth(float x){float b=x*x; return b*b*x;}
float ggx(vec3 n, vec3 v, vec3 l, float nv, float rough, float f0){
  float nl=max(0.,dot(n,l));
  vec3 h=normalize(v+l);
  float nh=max(0.,dot(n,h));
  float vh=clamp(dot(v,h),0.,1.);
  float a2=rough*rough;
  a2*=a2;
  float d=nh*nh*(a2-1.)+1.;
  float k=(rough+1.)*(rough+1.)*.125;
  float fresnel=f0+(1.-f0)*fifth(1.-vh);
  return fresnel*a2*nl/(12.56637*d*d*mix(nv,1.,k)*mix(nl,1.,k));
}
void main(){
  vec2 k=gl_FragCoord.xy;
  float grain=fract(52.982*fract(dot(k,vec2(.06711,.005837))))-.5;
  if(studioLight<.5){ gl_FragColor=vec4(rgb+grain*.012,1.); return; }
  vec3 n=normalize(worldN);
  vec3 v=normalize(worldV);

  float ao=physical.a;
  float metal=physical.b;
  float rough=clamp(physical.g,.2,.96);
  if(relight>.5){
    // Object-space grain stays attached when the chair and cube turn.
    vec2 st=surfacePos.xy+surfacePos.z*vec2(.38,.82);
    vec3 detail=texture2D(detailTex,st/9.6).rgb-.5;
    vec3 slope=vec3(detail.x,detail.y,detail.x*.38+detail.y*.82);
    n=normalize(n+slope*(.048+.052*rough));
    rough=clamp(rough+.125*detail.b,.2,.96);
  }
  vec3 r=reflect(-v,n);
  float nv=clamp(dot(n,v),.001,1.);
  float albedo=pow(physical.r,2.2);
  float f0=mix(.036,albedo,metal);
  vec3 key=normalize(vec3(-.64,.8,.57));
  vec3 rim=normalize(vec3(.91,.43,.28));
  float visibility=field.r;
  float nl=max(0.,dot(n,key)), side=max(0.,dot(n,rim));
  float diffuse=(.16+.105*n.y+.81*nl*visibility+.24*side+.18*field.b);
  float spec=.69*visibility*ggx(n,v,key,nv,.23+.73*rough,f0)
             +.22*ggx(n,v,rim,nv,.17+.8*rough,f0);
  float edge=fifth(1.-nv);
  float f=f0+(max(1.-rough,f0)-f0)*edge;
  float strip=1.-smoothstep(.035,.10+.19*rough,abs(r.x+.39));
  float windowLight=smoothstep(.64,.98,dot(r,normalize(vec3(.67,.42,.85))));
  float env=.045+.125*max(0.,r.y)+.37*windowLight+
            strip*(.13+.38*metal)*smoothstep(-.7,.37,r.y);
  float radiance=albedo*diffuse*(1.-metal)*(.964-.09*edge)
        +spec+f*env*(1.-.65*rough);
  vec3 reflected=mix(vec3(.78,.86,1.),vec3(.97,1.,1.),nl);
  vec3 c=pow(max(vec3(0.),radiance*reflected),vec3(1./2.2));
  c+=bounce*field.g*(.076+.33*physical.r+.095*metal);
  // Use neutral fill if the additional screen light field is unavailable.
  if(relight<.5)c+=vec3(.036,.068,.091)*field.b;
  c=c*ao*(.74+.26*visibility)+spill*ao;
  #ifdef UPHOLSTERY
  // The fabric has a grazing sheen, while the painted base catches
  // narrower reflections from the room and the near studio softbox.
  vec3 boxLight=normalize(vec3(-.75,.58,-.31));
  float velvet=smoothstep(.55,.715,rough);
  float lift=max(0.,dot(n,boxLight));
  float kicker=pow(max(0.,dot(r,normalize(vec3(-.8,.52,-.29)))),16.);
  float rail=(1.-smoothstep(.035,.16,abs(r.z-.33)))*smoothstep(-.5,.15,r.y);
  c+=ao*(vec3(.97,.98,1.)*(lift*.047+velvet*(grain*.033+.105*pow(1.-nv,2.5)))
        +(.35*kicker+.31*rail+.026)*(1.-velvet)*(.43+metal)
        +bounce*(.05+.12*edge)*max(0.,-n.z));
  #endif
  if(relight>.5){
    float contact=mix(.48,1.,localTint.a);
    float scatter=.38+.55*physical.r+.32*metal;
    c+=localTint.rgb*ao*scatter;
    // Strip reflections narrow on metal. Rough plastic spreads the highlight.
    vec3 world=cameraPosition-worldV;
    float high=smoothstep(-52.,-12.,world.y);
    float h=mix(-70.4,0.,high);
    vec3 source=normalize(vec3(0.,h-world.y,-43.-world.z));
    float alignment=dot(normalize(vec3(0.,r.y,r.z)+vec3(0.,0.,.00001)),source);
    float specStrip=smoothstep(.986-.38*rough,1.,alignment);
    float distanceFade=1./(1.+length(vec2(h-world.y,world.z+43.))*.032);
    c+=stripPower*mix(floorHue,bounce,high)*distanceFade*specStrip*ao
       *(.06+.30*metal+.16*edge)*(1.-rough);
    c*=contact;
  }
  // A soft shoulder protects detail in the white shell and aluminium.
  c=min(c,vec3(.82))+.18*(1.-exp(-max(c-.82,vec3(0.))*5.56));
  gl_FragColor=vec4(c+.009*grain,1.);
}`;function po(e){const t=parseInt(e.slice(1),16);return new Se(t>>16,t>>8&255,t&255).multiplyScalar(1/255)}function On(e){return e.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"default"})}function En({layer:e,tex:t},o){return e==="chair"?1:t&&o.leds.includes(t)?3:e==="led"?4:t?t===o.hotel?6:t===o.clinic?7:t===o.speaker?8:t===o.mips?9:t===o.mousepad?10:t===o.desk?11:t===o.strip?13:t===o.floor?14:t===o.wall?15:5:12}function Un(e,t,o,a,i,l,c){if(!t)return Ia(e,o);const s=new Ra({canvas:e,context:t,antialias:!0,alpha:!1});s.debug.onShaderError=(T,L,x,w)=>{throw new Error([T.getProgramInfoLog(L),T.getShaderInfoLog(x),T.getShaderInfoLog(w)].join(`
`))},e.addEventListener("webglcontextlost",a),s.setClearColor(789774),s.outputColorSpace=_a;const r=new Ha,n=Sn();let f=!1,d=!1,h=0,u=0;const p={calls:0,triangles:0};let m="",g=null;const y=_n(o,i,l,c,Math.min(4,s.capabilities.getMaxAnisotropy())),S=o.map(T=>{const{material:L,texture:x,lights:w}=y.surface(T),D=new Lo(T.geo,L);return D.matrixAutoUpdate=!1,D.renderOrder=En(T,i),r.add(D),{mesh:D,texture:x,lights:w,panel:null,rev:-1}});let M=!1;function k(){M=!1;for(const T of S){if(!T.panel)continue;const{detail:L}=T.panel;T.panel=null,L.removeFromParent(),L.material.dispose(),L.dispose()}g?.dispose(),g=null}function C(T){k(),console.warn("Relevo indisponível. Mantendo as matrizes planas.",T)}return{software:!1,lens(T,L,x){f=T==="high",h=L,u=x},get post(){return d},prepare:y.prepare,localLight:y.hasLocal,installPixel(T){g=T;try{S.forEach((L,x)=>{if(!L.lights)return;L.panel=Wa(T,L.lights,o[x].geo);const{detail:w}=L.panel;Ma(w.material,y.optics,"diode"),w.renderOrder=2,w.onBeforeRender=()=>{M=!0},w.onAfterRender=()=>{M=!1},L.mesh.add(w)})}catch(L){C(L)}},stats:p,graphics(){if(!m){const T=t.getExtension("WEBGL_debug_renderer_info");m=String(t.getParameter(T?.UNMASKED_RENDERER_WEBGL??t.RENDERER))}return m},lighting:y.lighting,render(T,L,x,w,D,V=o,X){(e.width!==w||e.height!==D)&&s.setSize(w,D,!1),y.chair.value=x,o.forEach(({layer:O,tex:b},B)=>{const F=S[B];O==="led"&&(F.mesh.matrix.equals(L)||(F.mesh.matrix.copy(L),F.mesh.matrixWorldNeedsUpdate=!0),F.panel?.update(T.position,L)),O==="chair"&&(F.mesh.visible=x<99.9,X?F.mesh.matrix.copy(X):F.mesh.matrix.makeTranslation(x,0,0),y.chairLocation.value.set(...dt).applyMatrix4(F.mesh.matrix),y.chairLocation.value.y=yt+Math.atan2(F.mesh.matrix.elements[8],F.mesh.matrix.elements[0]),F.mesh.matrixWorldNeedsUpdate=!0),F.texture&&b&&b.revision!==F.rev&&(F.texture.needsUpdate=!0,F.rev=b.revision)}),d=n.begin(s,f,w,D),y.optics.value.set(h,d?u:0,1/w,1/D);try{s.render(r,T)}catch(O){if(!M||t.isContextLost())throw O;C(O),s.resetState(),d=n.begin(s,f,w,D),s.render(r,T)}p.calls=s.info.render.calls,p.triangles=s.info.render.triangles,d&&(n.resolve(s),p.calls+=2,p.triangles+=2)},dispose(){e.removeEventListener("webglcontextlost",a),k();for(const{mesh:T}of S)T.material.dispose();y.dispose(),n.dispose(),s.dispose()}}}function _n(e,t,o,a,i=1){const l=Xa(t.leds[0].canvas),c={value:new Lt(0,0,0,0)};l.pcb.anisotropy=i;const s=Math.log2(Vt.width/1160),r=new Map;function n(b,B=!1){const F=r.get(b);if(F)return F;const _=new ja(b.canvas);return _.flipY=!1,B?(_.generateMipmaps=!1,_.minFilter=Ht):(_.anisotropy=i,b===t.floor&&!t.floorPhoto&&(_.wrapS=jt),b===t.weave&&(_.wrapS=_.wrapT=jt)),r.set(b,_),_}for(const{tex:b}of e)b&&b!==t.strip&&b!==t.wall&&!t.leds.includes(b)&&n(b);const f=un(),d=!!t.field&&e.some(b=>b.layer==="fixed"&&!b.lit&&b.geo.hasAttribute("transport")),h=d&&rn(e,t.local),u=h?nn([t.mips,t.hotel,t.clinic]):null,p=h?sn():null,m=`const float studioLight = ${Number(d)}.0;
const float relight = ${Number(h)}.0;
const float timber = ${+!!t.wood}.0;
`;function g(b){const B=o.find(F=>F.map===b);if(!B)throw Error("Missing reflection geometry");return B}const y=Tn(g(t.leds[0])),S=new go,M=new go,k={value:new Se},C={value:0},T={value:new Se(dt[0],yt,dt[2])},L=a.map(b=>({wall:po(b.wall),floor:po(b.floor),hot:po(b.hot)})),w={...{flux:{value:l.flux},cubeBasis:{value:S},cubeCenter:{value:new Se(...Yt)},uOn:l.light},...u?.uniforms,detailTex:{value:p},localField:{value:h&&t.local?n(t.local.map,!0):null},bounce:k,chairShift:C,chairLocation:T,stripPower:{value:1},wallHue:{value:L[0].wall},floorHue:{value:L[0].floor},hotHue:{value:L[0].hot},linenTex:{value:t.weave?n(t.weave):null},rollerTex:{value:f.normal},wallSources:{value:f.energy},lightField:{value:d&&t.field?n(t.field.map,!0):null},woodTex:{value:n(t.wood??t.desk)},padTex:{value:r.get(t.mousepad)},monitorTex:{value:r.get(t.mips)},notebookTex:{value:r.get(t.hotel)},tabletTex:{value:r.get(t.clinic)},monitorFrame:{value:_t(g(t.mips))},notebookFrame:{value:_t(g(t.hotel))},tabletFrame:{value:_t(g(t.clinic))},uLeds:{value:l.data}},D=new Map([[t.desk,Fn],[t.mousepad,Rn],[t.wall,An],[t.floor,Cn],[t.strip,Pn]]),V={mode:"aurora",color:"#ffffff",docked:!0,brightness:0};function X(b,B,F,_){w.wallHue.value=L[_].wall,w.hotHue.value=L[_].hot,w.floorHue.value=L[_].floor,w.stripPower.value=_===3?0:1,u?.update(),S.multiplyMatrices(y,M.setFromMatrix4(F).transpose()),V.brightness=B*100,l.update(Math.floor(b*24)/24,V)}function O({tex:b,geo:B,layer:F}){const _=b?t.leds.indexOf(b):-1;if(_>=0){const re=l.uniforms(_,[.855,.75,.79,.725,.973][_]);return{material:Ya(re),lights:re,texture:null}}const fe=b?r.get(b):null;if(b&&(b===t.mips||b===t.hotel||b===t.clinic))return{material:new Rt({vertexShader:cn,fragmentShader:fn,polygonOffset:b===t.mips,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{...w,uMap:{value:fe},matte:{value:+(b===t.mips)},coating:{value:b===t.mips?new Lt(.043,.15,5.8+s,.4):b===t.hotel?new Lt(.064,.235,3.7+s,.28):new Lt(.052,.21,4.3+s,.19)}}}),texture:fe,lights:null};const ce=b&&D.get(b);if(ce){const re=b===t.floor&&t.floorPhoto;re&&!B.hasAttribute("joint")&&B.setAttribute("joint",ur());const Oe=re?`#define PARQUET
`:b===t.wall?`#define WALL_BATCH
`:b===t.mousepad?`#define PAD_BATCH
`:"";return{material:new Rt({uniforms:{...w,uMap:{value:fe}},vertexShader:Oe+Ln,fragmentShader:Oe+ce}),texture:fe,lights:null}}return{material:new Rt({uniforms:{...w,uMap:{value:fe}},vertexShader:b?b.levels?Xt+`attribute vec3 color;
        uniform float stripPower;
        uniform vec3 bounce;
        varying vec3 rgb;varying vec2 coords;
        void main(){
          vec3 n=normalize(normal);
          vec3 v=normalize(cameraPosition-position);
          float edge=1.-max(0.,dot(n,v));
          vec3 r=reflect(-v,n);
          float sheen=.18*pow(max(0.,dot(r,normalize(vec3(.77,.38,.5)))),12.);
          rgb=color*(.87+.11*max(0.,n.z)+sheen+(.02+.16*edge*edge)*bounce);
          if(studioLight>.5){
            float side=pow(max(0.,dot(r,normalize(vec3(-.63,.53,.7)))),8.);
            rgb+=color*(.18*side+.27*edge*edge*bounce-.065*(1.-n.y));
          }
          if(relight>.5){
            vec3 nearby=position.x<0.?notebookLight:tabletLight;
            float side=max(0.,-sign(position.x)*n.x);
            float line=pow(max(0.,dot(r,normalize(vec3(-sign(position.x),.08,-.43)))),6.);
            rgb+=color*(.18*nearby*side+stripPower*bounce*(.16*side+.58*line+.16*edge*edge));
          }
          coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`:Xt+`attribute vec3 color;
    uniform float stripPower;
    uniform vec3 wallHue;
    varying vec3 rgb;varying vec2 coords;
    void main(){
      rgb=color;coords=uv;
      if(relight>.5){
        // Shared key sheet. The upright trim picks up the neighbouring
        // display and a narrow grazing highlight at the satin edge.
        if(normal.z>.85){
          vec3 v=normalize(cameraPosition-position);
          vec3 glow=normal.y>.1 ? notebookLight : monitorLight;
          float grazing=1.-abs(dot(normal,v));
          rgb=rgb*(.88+.32*glow)+.027*glow+.045*grazing;
          float bevel=(abs(normal.x)+max(0.,normal.y))*step(normal.y,.1);
          rgb+=wallHue*stripPower*bevel*.48;
        }else{
          vec3 delta=position-vec3(-47.,11.,-9.);
          vec3 fill=displayFill(vec3(.084,.27/(1.+dot(delta,delta)*.0037),.025));
          rgb*=.94+.67*fill;
        }
      }
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`:(B.hasAttribute("transport")?`#define STATIC_TRANSFER
`:"")+(B.hasAttribute("screens")?`#define LOCAL_TRANSFER
`:"")+In,fragmentShader:b?`uniform sampler2D uMap;
    varying vec3 rgb;varying vec2 coords;
    void main(){gl_FragColor=vec4(rgb,1.0)*texture2D(uMap,coords);}`:(F==="chair"?`#define UPHOLSTERY
`:"")+Dn}),texture:fe,lights:null}}return{surface(b){const B=O(b);B.lights||(B.material.vertexShader=m+B.material.vertexShader,B.material.fragmentShader=m+B.material.fragmentShader);const F=b.tex;return Ma(B.material,c,B.lights?"diode":F===t.strip?"strip":F&&(F===t.mips||F===t.clinic||F===t.hotel)?"display":"object"),B},optics:c,hasTransfer:d,hasLocal:h,prepare:X,chair:C,chairLocation:T,lighting(b){k.value.fromArray(b)},dispose(){p?.dispose(),f.normal.dispose(),f.energy.dispose(),l.dispose();for(const b of r.values())b.dispose()}}}const $=(e,t,o)=>Math.max(t,Math.min(e,o));function Je(e,t,o){const a=Ye(e),i=za(t),l=e==="chairBack"?i:e==="chairSide"?i+Math.PI/2:e==="chair"?i+Math.PI+.4:0,c=e==="mouse"||e==="mouseFront"||e==="cubo"?1:e==="keyboard"||e==="speakerL"||e==="speakerR"?.8:e==="hotel"||e==="mips"||e==="clinica"?.62:0,s=Hn(e,t,o);let r=Fo(e,t);const n=a?270:298;if(s.distance>n&&t<1){const f=Math.tan(r*Math.PI/360)*s.distance/n;r=Math.atan(f)*360/Math.PI,s.distance=n}return{...s,dolly:a?1:0,swivel:l,fov:r,focus:c}}const eo=e=>e==="curtain"||e==="hem",Ye=e=>e==="chair"||e==="chairBack"||e==="chairSide",za=e=>-.96+$((e-1.78)*.245,0,.24);function Hn(e,t,o){if(Ye(e))return{x:52,y:o?-12:-19,z:126,yaw:za(t),tilt:.13,distance:Math.max(o?270:292,149/t)};const a=Math.max(1,1.78/t),i=o?1.08:1,l=(c,s)=>Math.max(c/t,s)*i;switch(e){case"curtain":return{x:124,y:12,z:-36,yaw:-.11,tilt:.08,distance:o?86:63};case"hem":return{x:107,y:-67,z:-36,yaw:-.15,tilt:.19,distance:o?51:43};case"floor":return{x:-32,y:-71,z:-17,yaw:-.32,tilt:.33,distance:o?107:118};case"keyboard":return{x:-7,y:o?1.6:.45,z:16.25,yaw:-.115,tilt:1.01,distance:l(73,o?39:41)};case"mouse":case"mouseFront":return{x:21,y:o?2:1.26,z:15,yaw:e==="mouse"?-.645:-2.52,tilt:e==="mouse"?.88:.68,distance:l(25.8,o?28:30.4)};case"speakerL":case"speakerR":{const c=e==="speakerL"?-1:1;return{x:74.25*c,y:o?18.8:16.9,z:-18.8,yaw:c<0?-.48:.156,tilt:.155,distance:l(53,o?78:89)}}case"hotel":return{x:-48,y:11,z:-9,yaw:.128,tilt:.292,distance:l(84,66)};case"mips":return{x:-2,y:o?34:30.2,z:-34,yaw:-.042,tilt:.151,distance:l(153,95)};case"clinica":return{x:39,y:o?9.5:8,z:-18,yaw:-.31,tilt:.22,distance:l(63,48)};case"cubo":return{x:59,y:o?7:5.1,z:14,yaw:-.159,tilt:.35,distance:l(46,48)};default:{const c=$((t-.8)/.34,0,1);return{x:0,y:13*c,z:0,yaw:-.19-.028*c,tilt:.3-.014*c,distance:Math.min(298,190*a)}}}}function jn(e,t,o,a){if(eo(a)){e.yaw=$(e.yaw-t,-.92,.86),e.tilt=$(e.tilt+o,-.44,.6);return}if(Ye(a)){e.swivel+=t*1.82,e.tilt=$(e.tilt+o,-.035,.48);return}if(a==="floor"){e.yaw=$(e.yaw-t,-1.12,1.12),e.tilt=$(e.tilt+o,.08,.89);return}e.yaw=a==="mouse"||a==="mouseFront"?$(e.yaw-t,-Math.PI,Math.PI):$(e.yaw-t,-1.27,1.27),e.tilt=$(e.tilt+o,.045,1.23)}function Vn(e,t,o,a){if(eo(a)){e.x=$(e.x-t,96,167),e.y=$(e.y+o,-74,140);return}if(Ye(a)){e.y=$(e.y+o,-68,49),e.z=$(e.z-t,101,149);return}e.x=$(e.x-t*Math.cos(e.yaw),-77,77),e.y=a==="floor"?$(e.y+o,-75,-54):$(e.y+o,1,44),e.z=$(e.z+t*Math.sin(e.yaw),-34,27)}function sa(e,t,o){if(eo(o)){e.distance=$(e.distance*t,14,128);return}if(o==="floor"){e.distance=$(e.distance*t,26,178);return}if(Ye(o)){e.distance=$(e.distance*t,63,300);return}const a=o==="mouse"||o==="mouseFront"?13:o==="keyboard"?19:o==="speakerL"||o==="speakerR"?32:o==="cubo"?28:o==="mips"?55:o==="hotel"?24:o==="clinica"?34:82;e.distance=$(e.distance*t,a,330)}function Fo(e,t){if(e!=="desk"&&e!=="free")return 34.2;if(t<1){const o=Math.tan(29*Math.PI/180)*390/844;return Math.max(34.2,2*Math.atan(o/t)*180/Math.PI)}return t>1.78?Math.max(27,2*Math.atan(.308*1.78/t)*180/Math.PI):34.2}function la(e){return Math.atan2(Math.sin(e),Math.cos(e))}function Bn(e,t,o,a){const i={...e},l=la(t.yaw-i.yaw),c=la(t.swivel-i.swivel),s=Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z),r=Math.log(t.distance/i.distance),n=y=>y.y<-40,f=a||n(i)!==n(t),d=a?.clone()??zo(i,new Se),h=zo(t,new Se),u=f?d.clone():null,p=$(370+s*2.7+152*Math.abs(r)+105*Math.abs(l)+86*Math.abs(c)+146*Math.abs(t.tilt-i.tilt),f?970:400,1080),m=Math.min(54,s*.34)*$((190-Math.max(i.distance,t.distance))/70,0,1),g=Object.keys(i);return{duration:p,target:t,waypoint:u,sample(y,S){const M=$((y-o)/p,0,1);if(M===1)return Object.assign(S,t),!0;const k=M*M*M*(10+M*(-15+6*M));if(u){const C=x=>x*x*(3-2*x),T=C($((M-.3)/.4,0,1)),L=C(Math.min(1,M/.3,(1-M)/.3));u.lerpVectors(d,h,k),u.y=d.y+(h.y-d.y)*T,u.z+=Math.max(0,61-u.z)*L}for(const C of g)S[C]=i[C]+(t[C]-i[C])*k;return S.yaw=i.yaw+l*k,S.swivel=i.swivel+c*k,S.distance=i.distance*Math.exp(r*k)+m*Math.sin(Math.PI*k),!1}}}function Nn(e,t,o){const a=Math.log(e/t)*Math.exp(-Math.max(0,o)/54);return Math.abs(a)<18e-5?t:t*Math.exp(a)}function zo(e,t){const o=e.distance*Math.cos(e.tilt),a=e.y<-52&&e.dolly<.1;return t.set($(e.x+o*Math.sin(e.yaw),-166-470*e.dolly,166),$(e.y+e.distance*Math.sin(e.tilt),e.y<0?-73:3,a?-11:146+380*e.dolly),$(e.z+o*Math.cos(e.yaw),-32,300))}function $n(e,t,o,a,i){e.aspect=o,e.fov=t.fov??Fo(a,o),i?e.position.copy(i):zo(t,e.position),e.lookAt(t.x,t.y,t.z),e.updateProjectionMatrix(),e.updateMatrixWorld()}async function Jn({canvas:e,source:t,label:o,fail:a,ready:i}){const l=On(e),[c,s]=await Promise.all([gn(),mn(t,!!l)]),r=ca(!!c);c?.(r,s.speaker);for(const v of[-1,1])r.group([75.4*v,0,-28],[0,-v*.13,0],()=>{r.pick(v<0?"speakerL":"speakerR",[0,19,.61],[21.56,37.58,21.8])});r.pick("curtain",[134,36.5,-36],[88,221,8]),Mr(r,s,s.strip,!!l&&s.floorPhoto),c||(zr(r,s.speaker),en(r));const n=Zr(r,!!c);Jr(r,s),c||br(r),r.group(dt,[0,yt,0],()=>{r.pick("chair",[0,75,19],[43,54,13]),r.pick("chair",[0,113,25],[27,30,9]),r.pick("chair",[0,44,0],[51,10,53])});const f=r.finish(l?"webgl":"cpu"),d=!!c&&rr(f,s.field);s.setStudio(d);const h=Un(e,l,f,a,s,r.reflective,Ut),u=new Va(34.2,1,1,840),p=new Fe,m=new Fe,g=new Fe().makeTranslation(...Yt),y=g.clone().invert(),S=r.targets.map(v=>({...v,box:new Ba().setFromCenterAndSize(new Se,new Se(...v.size))})),M=new Bo,k=new Bo,C=new Se,T=new Fe,L=new Fe;let x={keyLight:2,cubePower:!0,light:0,over:null,shot:"desk",reduced:!1,muted:!1,mobile:!1},w=Je("desk",1.8,!1),D=null,V=null,X=0,O=0,b=0,B=0,F=0,_=0,fe=!1,ce=!1,De=!1,re=0,Oe=NaN,ut=-1,wt=-1,je=!1,ht,mt=!1,N=!0;const Mt={...w},zt=new Fe,U=Object.keys(w),G=h.software,ne=G?pn(f):f,ee=G?[...ne.filter(v=>v.layer!=="chair"),...f.filter(v=>v.layer==="chair")]:f,K=tr();let Q=Ja();const H=()=>Q==="auto"?K.tier():Q;let z=null,E=null,oe=null,I=-1,R=0,de=-1/0;const me=[];function Ve(){return{post:!!h.post,localLight:!!h.localLight,lamp:x.light,studioLight:d,wood:!!s.wood,engine:G?"CPU":"WebGL 2",gpu:h.graphics(),model:!!c,tier:H(),mode:Q,width:e.width,height:e.height,...h.stats,live:performance.now()-R<(z?1800:340)?No(me):null,result:oe,progress:z?.progress??null}}function ie(){z&&(re=0,w=z.prior,z=null,E&&(h.installPixel?.(E),E=null),R=0,me.length=0,N=!0,Ke())}function to(v){if(!z)return;z.start||(z.start=v);const W=(v-z.start)/(z.seconds*1e3+io),ue=Je("desk",O/b,x.mobile);if(w={...ue,yaw:ue.yaw+.37*Math.sin(Math.PI*2*W),tilt:ue.tilt+.14*Math.sin(Math.PI*W)**2,distance:ue.distance*(1-.15*Math.sin(Math.PI*W)**2)},z.progress=Math.min(1,W),z.cube){const ae=Je("cubo",O/b,x.mobile),Ce=Math.sin(Math.PI*z.progress)**2;for(const se of U)se!=="fov"&&(w[se]+=(ae[se]-w[se])*Ce);re=z.progress*Math.PI*2}}function Qe(v,A,W){if(A){const Te=v-R;R&&Te>0&&Te<1800?(me.push(Te),me.length>64&&me.shift(),Q==="auto"&&K.observe(Te)):me.length=0,R=v}else R=0,me.length=0;if(!z)return;const{start:ue,frames:ae,last:Ce,dpr:se}=z;if(se!==devicePixelRatio){ie();return}if(!(v-ue<io)){if(!Ce){z.last=v;return}if(ae.push(v-Ce),z.last=v,v-ue>=z.seconds*1e3+io){const Te=No(ae);Te&&(oe={post:!!h.post,seconds:z.seconds,dpr:se,...Te,size:e.width+" × "+e.height,quality:W,cube:z.cube}),ie()}}}function kt(){if($n(u,w,O/b,x.shot,D?.waypoint),x.shot==="desk")for(const v of Object.keys(r.labels)){if(z?.cube){o(v,-999,-999);continue}const A=C.copy(r.labels[v]).project(u);o(v,(1+A.x)*O/2,(1-A.y)*b/2)}}let pe=!0;function Pe(v,A){if(z||Ye(x.shot)||x.shot==="floor"||eo(x.shot))return null;M.origin.copy(u.position),M.direction.set(v/O*2-1,1-A/b*2,.6).unproject(u).sub(M.origin).normalize(),T.copy(m).invert(),L.copy(p).invert();let W=1/0,ue=null;for(const ae of S)if(!(ae.target==="chair"&&!pe)&&(k.copy(M),ae.target==="chair"&&k.applyMatrix4(L),ae.target==="cubo"&&k.applyMatrix4(T),k.applyMatrix4(ae.inverse),k.intersectBox(ae.box,C))){const Ce=C.distanceTo(k.origin);Ce<W&&(W=Ce,ue=ae.target)}return ue}const ve=Pa(xe);function Ke(){ve.cancel(),!ce&&!B&&!fe&&!x.muted&&!document.hidden&&(B=requestAnimationFrame(Sa))}function ka(v){D?.sample(v,w)&&(D=null),V!==null&&(w.distance=Nn(w.distance,V,v-X),X=v,w.distance===V&&(V=null))}function Io(){return!z&&(x.shot==="hotel"||no(x.shot,x.over)==="hotel")}function Sa(v){if(B=0,ce||!O||!b||fe||document.hidden||x.muted)return;const A=!!z||!!D||V!==null||_>0&&v-_<130,W=Number(z?z.cube:Qa(x.shot,x.over,x.cubePower)),ue=Ca(x.shot,W===1,x.reduced),ae=ue>0,Ce=G?110:1e3/24-1;if(!A&&!N&&!De&&ae&&(v-F)*ue<Ce){Ke();return}if(!(!A&&!N&&!De&&!ae))try{ka(v),to(v);const se=x.light;!ae||z?ht=void 0:ht??=v;const Te=(v-(z?.start??ht??v))*ue/1e3;s.lights(se);const Ta=ve.sample(v,x,!!z);s.content(Io(),Ta,Te,W),re!==Oe&&(m.copy(g).multiply(zt.makeRotationY(re)).multiply(y),Oe=re),kt();const ao=Math.min(1,Math.max(0,(w.yaw+.213)/.2,(182-w.distance)/38,(w.tilt-.37)/.33)),ro=ao*ao*(3-2*ao)*100*(1-w.dolly);pe=ro<99.9,wr(p,ro,w.dolly,w.swivel);const Be=H(),Tt=G&&A&&Be!=="high",Ho=Tt?w.dolly===0?ne:ee:f,jo=ut!==se||wt!==W;if(jo&&h.lighting(Ut[se].bounce,W),G){let Re=jo||je!==Tt;for(const Ne of U)Mt[Ne]!==w[Ne]&&(Mt[Ne]=w[Ne],Re=!0);if(Re)for(const Ne of Ho)Da(Ne,u.position,Ut[se].bounce,W,d,Ne.layer==="chair"?p:void 0);je=Tt}ut=se,wt=W,h.prepare?h.prepare(Te,W,m,se):(!A||I!==W||!Tt&&v-de>=(Be==="eco"?75:Be==="high"?24:42)||!mt)&&(s.reflect(u.position,m,r.reflective,W,A&&Be!=="high"),I=W,de=v);const[La,Aa]=er(O,b,devicePixelRatio,Be,G,A,ae);h.lens?.(Be,u.position.distanceTo(C.set(w.x,w.y,w.z)),w.focus),h.render(u,m,ro,La,Aa,Ho,p),Qe(v,A,Be),mt||(mt=!0,i(),s.loadAvailability().then(Re=>{Re&&!ce&&(Io()||s.missingMenu)&&xe()}),h.installPixel&&Ka().then(Re=>{if(Re){if(ce){Re.dispose();return}if(z){E=Re;return}h.installPixel?.(Re),xe()}})),N=!1,De=A,F=v,A||ae?Ke():ve.wait()}catch(se){console.error(se),a()}}function xe(){N=!0,Ke()}function Do(){const v=e.clientWidth,A=e.clientHeight;if(v===O&&A===b||!v||!A)return;const W=O<b!=v<A;ie(),O=v,b=A,D=null,V=null,x.shot!=="free"||W?w=Je(x.shot,v/A,x.mobile):w.fov=Fo("free",v/A),xe()}const Oo=new ResizeObserver(Do);Oo.observe(e);const Eo=new IntersectionObserver(([v])=>{fe=!v.isIntersecting,fe?(ve.cancel(),ie()):xe()});Eo.observe(e);function Uo(){document.hidden?(ve.cancel(),ie()):xe()}document.addEventListener("visibilitychange",Uo),Do();function oo(v,A=!1){ie(),V=null;const W=Je(v,O/b,x.mobile);D=x.reduced||A?null:Bn(w,W,performance.now(),D?.waypoint),D||(w=W),re=0,xe()}function St(){ie(),D&&(Ye(x.shot)||w.dolly>0||D.waypoint)&&(w=D.target),D=null,_=performance.now(),xe()}let _o=0;return{hit:Pe,go:oo,snapshot:Ve,stop:ie,preference(v){ie(),Q=v,K.reset(),R=0,oe=null;try{localStorage.setItem("lab.quality.v4",v)}catch{}xe()},benchmark(v=!1,A=6){z||fe||x.muted||document.hidden||x.shot!=="desk"||(D=null,V=null,_=R=0,me.length=0,oe=null,z={seconds:A,dpr:devicePixelRatio,cube:v,start:0,prior:Je("desk",O/b,x.mobile),last:0,progress:0,frames:[]},xe())},async language(){const v=++_o,A=await wa(t);!ce&&v===_o&&(s.language(A),xe())},update(v){const A=x;x=v,!(!(no(A.shot,A.over)!==no(v.shot,v.over))&&A.shot===v.shot&&A.cubePower===v.cubePower&&A.light===v.light&&A.keyLight===v.keyLight&&A.muted===v.muted&&A.mobile===v.mobile&&A.reduced===v.reduced)&&((v.shot!==A.shot||v.muted)&&ie(),(v.light!==A.light||v.keyLight!==A.keyLight)&&(ie(),oe=null),v.keyLight!==A.keyLight&&n(v.keyLight),v.shot!==A.shot&&v.shot!=="free"&&oo(v.shot),v.reduced&&V!==null&&(w.distance=V,V=null),(v.mobile!==A.mobile||v.reduced&&!A.reduced)&&v.shot!=="free"&&oo(v.shot,!0),xe())},orbit(v,A){St(),jn(w,v,A,x.shot)},pan(v,A){St(),Vn(w,v*w.distance*86e-5,A*w.distance*86e-5,x.shot)},zoom(v){if(St(),x.reduced)sa(w,v,x.shot);else{const A={...w,distance:V??w.distance};sa(A,v,x.shot),V===null&&(X=_),V=A.distance}},turn(v){St(),re+=v},dispose(){ce=!0,ve.cancel(),cancelAnimationFrame(B),Oo.disconnect(),Eo.disconnect(),document.removeEventListener("visibilitychange",Uo),G&&ne.filter(v=>!f.includes(v)).forEach(v=>v.geo.dispose()),f.forEach(v=>v.geo.dispose()),E?.dispose(),h.dispose()}}}export{Jn as studio};
