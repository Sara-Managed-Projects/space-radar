// site/long-light/scenes.js -- the pictures of The long light: one full-screen fragment shader, nine scenes along s (0 to 8), WebGL1, no library.
// ILLUSTRATIVE except two things: the microwave background in scene 3 is NASA / WMAP Science Team's measured map (LAMBDA; CREDITS.md "The CMB map"),
// in this project's own colours, and the stars of scene 8 are data/stars.bin where they stand for the visitor's place and minute.
// Only the one or two scenes s lies between are computed for a frame. LOW is the lighter path: three octaves for five.
export const SCENES = 9;
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
export const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float S;uniform sampler2D M;uniform float HM;
#ifdef LOW
#define OCT 3
#else
#define OCT 5
#endif
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
vec2 h2(vec2 p){return vec2(h(p),h(p+17.7));}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,v=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<OCT;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
float ridge(vec2 p){float a=.55,v=0.;mat2 m=mat2(1.5,1.3,-1.3,1.5);for(int i=0;i<OCT;i++){float r=1.-abs(2.*n(p)-1.);v+=a*r*r;p=m*p+3.1;a*=.5;}return v;}
float cell(vec2 p){vec2 i=floor(p),f=p-i;float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(x,y);vec2 d=o+h2(i+o)-f;float l=dot(d,d);if(l<a){b=a;a=l;}else if(l<b)b=l;}return sqrt(b)-sqrt(a);}
vec3 cmb(float g){float t=clamp(g,0.,1.)*6.;vec3 a=vec3(.561,.706,.933),b=vec3(.247,.447,.812),c=vec3(.122,.227,.451),d=vec3(.086,.094,.122),e=vec3(.42,.184,.11),f=vec3(.784,.396,.173),k=vec3(.957,.722,.439);
 return t<1.?mix(a,b,t):t<2.?mix(b,c,t-1.):t<3.?mix(c,d,t-2.):t<4.?mix(d,e,t-3.):t<5.?mix(e,f,t-4.):mix(f,k,t-5.);}
vec3 inst(vec2 u,float q){float r=length(u)+.001,a=atan(u.y,u.x);float z=log(r)*2.4-q*2.6;vec2 d=u/r;float e=ridge(d*2.3+vec2(z*1.1,z*.7)),f=fbm(d*5.+z*2.2);
 vec3 c=mix(vec3(.05,.0,.16),vec3(.45,.12,.95),e);c+=vec3(1.,.75,1.)*pow(e,3.)*.8;c+=vec3(.7,.8,1.)*f*.25;return c*smoothstep(1.7,.1,r)+vec3(1.,.93,1.)*exp(-r*r*18.)*1.4;}
float plasma(vec2 u,float q){vec2 w=vec2(fbm(u*1.6+q*.7),fbm(u*1.6+5.2-q*.5));vec2 v=vec2(fbm(u*2.1+3.*w+q*.4),fbm(u*2.1+3.*w+8.3));return fbm(u*2.4+3.4*v);}
vec3 hot(float f,float t){vec3 c=mix(vec3(.55,.08,.01),vec3(1.,.42,.05),smoothstep(.2,.5,f));c=mix(c,vec3(1.,.83,.45),smoothstep(.42,.66,f));c=mix(c,vec3(1.,.98,.92),smoothstep(.58,.8,f));return mix(c,c*c*vec3(1.1,.75,.5),t);}
vec3 sec(vec2 u,float q){float f=plasma(u*1.25,q);float e=ridge(u*2.6+f*2.2+q*.4);float x=smoothstep(.26,.74,f);vec3 c=mix(vec3(.62,.10,.01),vec3(1.,.46,.05),smoothstep(.0,.45,x));c=mix(c,vec3(1.,.80,.34),smoothstep(.4,.8,x));c+=vec3(1.,.85,.5)*pow(e,4.)*.45;float r=length(u-vec2(.35,.22));return c*(.5+.75*exp(-r*r*1.3))+vec3(1.,.95,.85)*exp(-r*r*5.)*.75;}
vec3 five(vec2 u,float q){float f=plasma(u*1.5,q+2.);vec3 c=hot(f+.02,.35)*.62;vec2 g=u*7.;vec2 i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=i+vec2(x,y);vec2 r=h2(o);vec2 k=g-o-.5-.38*sin(6.28*r+q*2.);float he=step(.72,h(o+4.));
  if(he>.5){for(int j=0;j<4;j++){float a=1.57*float(j)+6.28*r.x;float d=length(k-.12*vec2(cos(a),sin(a)));c+=vec3(1.,.9,.6)*(.0035/(d*d+.003))*.35;}}else{float d=length(k);c+=vec3(1.,.6,.3)*(.002/(d*d+.004))*.35;}}return c;}
vec3 clearing(vec2 u,float q){vec2 m=vec2(.5+u.x*.16+q*.01,.5+u.y*.3);vec3 back=mix(vec3(.02),cmb(texture2D(M,m).r),HM)*1.3*mix(1.,.18,smoothstep(.3,.62,q));float f=plasma(u*1.05+vec2(0.,q*.5),q*.6+3.);float edge=.5*length(u-vec2(.3,.2));float t=mix(-.35,1.35,smoothstep(-.62,.5,q));float a=1.-smoothstep(f*.9+edge-.08,f*.9+edge+.10,t);vec3 fog=hot(f+.07,.4);float rim=a*(1.-a)*4.;return mix(back,fog,a)+vec3(1.,.58,.22)*rim*.8;}
vec3 dark(vec2 u,float q){vec2 v=u*1.25+vec2(q*.12,.0);vec2 w=vec2(fbm(v*1.3+2.),fbm(v*1.3+9.));vec2 rv=mat2(.8,.6,-.6,.8)*v;float f=.6*fbm(v*1.5+w*(1.6+.5*q))+.4*fbm(rv*2.3+w.yx*1.1+4.7);float e=.5*(ridge(v*1.2+w*.9)+ridge(rv*1.7+w.yx*.7+2.3));float g=smoothstep(.24,.72,f);float clump=smoothstep(.42,.72,fbm(rv*1.1+w*.8+6.1))*smoothstep(.2,.6,f);g=clamp(g+clump*(.25+.3*q),0.,1.2);vec3 c=vec3(.010,.013,.030)+vec3(.07,.14,.34)*pow(g,1.35)*1.5*(.75+.25*q)+vec3(.08,.12,.30)*pow(smoothstep(.2,.7,e),2.)*(.35+.4*q);c+=vec3(.30,.13,.10)*pow(smoothstep(.55,1.,g),2.)*.5;return c*.85;}
vec3 first(vec2 u,float q){vec3 gas=dark(u,q+1.);float lit=smoothstep(-.6,.55,q);vec3 c=gas*1.1;float neb=fbm(u*3.1+7.);for(int k=0;k<2;k++){float sc=k==0?1.7:4.2;vec2 g=u*sc+float(k)*7.3+.31;vec2 i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=i+vec2(x,y);float id=h(o+float(k)*9.);if(id>(k==0?.66:.5))continue;vec2 d=g-o-.5-.36*(h2(o+3.)*2.-1.);float on=smoothstep(id*1.35,id*1.35+.14,lit*1.04);if(on<=0.)continue;d+=0.*neb;float r=length(d);float pw=.35+1.1*pow(h(o+8.),2.);float b=(.22+.34*pw)*on;float ir=r+(neb-.5)*.22;float cav=smoothstep(b,b*.25,ir);float shell=smoothstep(b*1.12,b*.95,ir)*smoothstep(b*.62,b*.98,ir);float m=k==0?1.:.4;
  c=mix(c,c*.35+vec3(.02,.045,.11)*pw,cav*.7*m);c+=(vec3(.16,.26,.62)+vec3(.5,.12,.3)*neb)*shell*neb*1.5*m*pw;c+=vec3(.35,.55,1.)*on*exp(-r*r*(26./pw))*.55*m;c+=vec3(.85,.92,1.)*on*m*pw*.0042/(r*r+.0007);float sp=.0035*pw*on*m;c+=vec3(.6,.78,1.)*sp*(smoothstep(.55,.0,abs(d.x))/(abs(d.y)+.006)+smoothstep(.55,.0,abs(d.y))/(abs(d.x)+.006))*.5;}}return c;}
vec3 spiral(vec2 d,float id,float sz){float a=6.28*id;d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;d.y/=mix(.3,.9,h(vec2(id,2.)));float r=length(d)/sz;if(r>1.6)return vec3(0.);float t=atan(d.y,d.x);float arm=.5+.5*cos(2.*t-5.5*log(r+.06)+6.28*id);float disc=exp(-r*3.2);vec3 c=mix(vec3(.5,.65,1.),vec3(1.,.82,.6),smoothstep(.6,.0,r));return c*(disc*(.25+1.1*arm)+exp(-r*r*40.)*1.3);}
vec3 web(vec2 u,float q){vec2 v=u*(1.2-.14*q)+vec2(q*.05,.0);float wa=fbm(v*1.4+3.);vec2 w=v+.42*vec2(wa,fbm(v*1.4+8.));float ce=cell(w*1.7+2.),cs=cell(w*4.3);float br=.35+1.1*fbm(w*2.1+5.);float f=clamp(exp(-ce*5.2)*br*.74+exp(-cs*9.)*br*.40,0.,.95);vec3 c=vec3(.010,.010,.026)+vec3(.17,.11,.40)*pow(f,1.7)*.8+vec3(.75,.36,.50)*pow(f,4.)*.6+vec3(1.,.70,.42)*pow(f,12.)*.35;vec2 gw=w*46.,gi=floor(gw);float gd=length(gw-gi-.5-.3*(h2(gi)*2.-1.));c+=vec3(1.,.82,.68)*step(.975-.72*f,h(gi+2.))*smoothstep(.17,.0,gd)*(.25+f)*.8;for(int k=0;k<2;k++){float sc=k==0?1.45:4.1;vec2 g=v*sc+float(k)*3.7+.4;vec2 i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=i+vec2(x,y);float id=h(o+float(k)*5.);if(id>(k==0?.72:.6))continue;vec2 d=g-o-.5-.34*(h2(o+6.)*2.-1.);float gz=smoothstep(-.9,.4,q-.4*id);c+=spiral(d,h(o+2.),(k==0?.48:.24)*gz+.02)*(k==0?1.6:.75);}}return c;}
vec3 sun(vec2 u,float q){float nar=clamp((R.x/R.y-.6)/1.,0.,1.);vec2 s=u-mix(vec2(.2,.42),vec2(.6,.1),nar);vec2 k=mat2(.96,.28,-.28,.96)*s;k.y*=3.4;float r=length(k);float t=atan(k.y,k.x);vec2 ct=vec2(cos(t),sin(t));float w=fbm(vec2(r*8.+.35*sin(t*2.+r*5.),q*.3)+ct*1.1)*.55+fbm(vec2(r*30.,0.)+ct*.4)*.45;float form=smoothstep(-.75,.4,q);float gap=1.-form*.85*(smoothstep(.06,.0,abs(r-.85))+smoothstep(.06,.0,abs(r-1.25))+smoothstep(.07,.0,abs(r-1.8)));
 vec3 c=vec3(.005,.005,.012)+vec3(1.25,.55,.16)*w*exp(-abs(r-.5)*1.7)*clamp(gap,0.,1.)*smoothstep(.38,.6,r)+vec3(.30,.17,.24)*w*exp(-r*.75)*.5*clamp(gap,0.,1.);
 for(int j=0;j<3;j++){float rr=j==0?.85:j==1?1.25:1.8;float a=(j==0?2.4:j==1?3.6:4.25)+q*(.5/rr);vec2 pos=rr*vec2(cos(a),sin(a));vec2 d=k-pos;d.y/=3.4;float l=length(d);float sz=(j==0?.026:j==1?.06:.042)*form;vec2 ld=normalize(vec2(-pos.x,-pos.y/3.4));float z=sqrt(max(0.,1.-l*l/(sz*sz+1e-6)));float lam=clamp(dot(vec3(ld*.92,.39),vec3(d/(sz+1e-4),z)),0.,1.);float band=.82+.18*sin(d.y/(sz+1e-4)*9.+1.5*n(d*80.));vec3 pc=j==1?mix(vec3(.72,.45,.25),vec3(.98,.86,.66),band):j==0?vec3(.55,.36,.28):vec3(.42,.58,.78);c=mix(c,pc*(lam*1.15+.03)*(j==1?band:1.),smoothstep(sz+.8/min(R.x,R.y),sz-1.6/min(R.x,R.y),l)*step(.006,sz));}
 float d=length(s);float px=1.6/min(R.x,R.y);float R0=.34;float mu=sqrt(max(0.,1.-d*d/(R0*R0)));vec2 b=s*(1.+.55*pow(d/R0,4.));float gran=ridge(b*17.+q)*.5+ridge(b*41.)*.3;float spot=smoothstep(.66,.8,fbm(b*6.+11.));vec3 disc=mix(vec3(1.2,.16,.01),vec3(2.6,.95,.14),smoothstep(0.,.8,mu))*(.42+.95*gran);disc+=vec3(2.2,1.3,.45)*pow(gran,3.)*.8;disc*=1.-.62*spot*smoothstep(.25,.6,mu);c=mix(c,disc,smoothstep(R0+px,R0-px,d));float o=max(0.,d-R0);float an=atan(s.y,s.x);c+=(vec3(1.,.45,.1)*exp(-o*7.)*.75+vec3(1.,.7,.35)*exp(-o*32.)*.8*(.6+.8*fbm(vec2(cos(an),sin(an))*3.+vec2(o*9.,-q))))*step(R0-.004,d);return c;}
vec3 night(vec2 u,float q){float y=(gl_FragCoord.y/R.y);vec3 c=mix(vec3(.075,.085,.15),vec3(.008,.012,.034),smoothstep(.12,.95,y));float b=abs(dot(u-vec2(.1,.25),vec2(.62,-.78)));float mw=exp(-b*b*9.)*(.35+.9*fbm(u*4.+2.))*smoothstep(.1,.5,fbm(u*2.6+6.));return c+vec3(.10,.11,.17)*mw*.55+vec3(.34,.17,.09)*exp(-max(y-.16,0.)*11.)*.55;}
vec3 scene(float k,vec2 u,float q){return k<.5?inst(u,q):k<1.5?sec(u,q):k<2.5?five(u,q):k<3.5?clearing(u,q):k<4.5?dark(u,q):k<5.5?first(u,q):k<6.5?web(u,q):k<7.5?sun(u,q):night(u,q);}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/min(R.x,R.y);u*=R.x<R.y?.86:1.;float s=clamp(S,0.,8.);float k=floor(s+.5),q=s-k;vec3 c=scene(k,u,q);float e=abs(q);if(e>.3){float j=clamp(k+(q>0.?1.:-1.),0.,8.);c=mix(c,scene(j,u,s-j),smoothstep(.3,.7,e));}
 c=1.-exp(-c*1.25);c*=1.-.32*pow(length(gl_FragCoord.xy/R-.5)*1.25,2.5);c+=(h(gl_FragCoord.xy)-.5)/190.;gl_FragColor=vec4(c,1.);}`;
export function createScenes(cv, { low = false, map = '../images/deep/cmb/wmap-ilc-9yr.webp' } = {}) {
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, (low ? '#define LOW\n' : '') + FRAG)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(pr, n), uR = U('R'), uS = U('S'), uH = U('HM'); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 128, 255]));
  let has = 0; const api = { gl, onmap: null, mapReady: false, draw(s) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uS, s); gl.uniform1f(uH, has); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
  const i = new Image(); i.onload = () => { gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); has = 1; api.mapReady = true; if (api.onmap) api.onmap(); };
  i.src = map; return api;
}
