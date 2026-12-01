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
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,v=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<OCT;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
float ridge(vec2 p){float a=.55,v=0.;mat2 m=mat2(1.5,1.3,-1.3,1.5);for(int i=0;i<OCT;i++){float r=1.-abs(2.*n(p)-1.);v+=a*r*r;p=m*p+3.1;a*=.5;}return v;}
vec3 cmb(float g){float t=clamp(g,0.,1.)*6.;vec3 a=vec3(.561,.706,.933),b=vec3(.247,.447,.812),c=vec3(.122,.227,.451),d=vec3(.086,.094,.122),e=vec3(.42,.184,.11),f=vec3(.784,.396,.173),k=vec3(.957,.722,.439);
 return t<1.?mix(a,b,t):t<2.?mix(b,c,t-1.):t<3.?mix(c,d,t-2.):t<4.?mix(d,e,t-3.):t<5.?mix(e,f,t-4.):mix(f,k,t-5.);}
vec3 inst(vec2 u,float q){float r=length(u)+.001,a=atan(u.y,u.x);float z=log(r)*2.4-q*2.6;vec2 d=u/r;float e=ridge(d*2.3+vec2(z*1.1,z*.7)),f=fbm(d*5.+z*2.2);
 vec3 c=mix(vec3(.05,.0,.16),vec3(.45,.12,.95),e);c+=vec3(1.,.75,1.)*pow(e,3.)*.8;c+=vec3(.7,.8,1.)*f*.25;return c*smoothstep(1.7,.1,r)+vec3(1.,.93,1.)*exp(-r*r*18.)*1.4;}
float plasma(vec2 u,float q){vec2 w=vec2(fbm(u*1.6+q*.7),fbm(u*1.6+5.2-q*.5));vec2 v=vec2(fbm(u*2.1+3.*w+q*.4),fbm(u*2.1+3.*w+8.3));return fbm(u*2.4+3.4*v);}
vec3 hot(float f,float t){vec3 c=mix(vec3(.55,.08,.01),vec3(1.,.42,.05),smoothstep(.2,.5,f));c=mix(c,vec3(1.,.83,.45),smoothstep(.42,.66,f));c=mix(c,vec3(1.,.98,.92),smoothstep(.58,.8,f));return mix(c,c*c*vec3(1.1,.75,.5),t);}
vec3 sec(vec2 u,float q){float f=plasma(u*1.1,q);return hot(f*1.15+.16,0.);}
vec3 five(vec2 u,float q){float f=plasma(u*1.5,q+2.);vec3 c=hot(f+.02,.35)*.62;vec2 g=u*7.;vec2 i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=i+vec2(x,y);vec2 r=h2(o);vec2 k=g-o-.5-.38*sin(6.28*r+q*2.);float he=step(.72,h(o+4.));
  if(he>.5){for(int j=0;j<4;j++){float a=1.57*float(j)+6.28*r.x;float d=length(k-.12*vec2(cos(a),sin(a)));c+=vec3(1.,.9,.6)*(.0035/(d*d+.003))*.35;}}else{float d=length(k);c+=vec3(1.,.6,.3)*(.002/(d*d+.004))*.35;}}return c;}
vec3 clearing(vec2 u,float q){vec2 m=vec2(.5+u.x*.16+q*.01,.5+u.y*.3);vec3 back=mix(vec3(.02),cmb(texture2D(M,m).r),HM);float f=plasma(u*1.15,q+3.);float gate=mix(.1,1.05,smoothstep(-.55,.2,q))+.25*(1.-smoothstep(.0,1.4,length(u)));float fog=(1.-smoothstep(f-.16,f+.1,gate*.9));vec3 c=mix(back*1.35,hot(f+.05,.55),fog);float rim=smoothstep(.0,.5,fog)*smoothstep(1.,.5,fog);return c+vec3(1.,.5,.2)*rim*.55;}
vec3 dark(vec2 u,float q){float f=ridge(u*1.1+vec2(q*.2,0.)+fbm(u*1.3+q*.15));f=pow(f,3.);vec3 c=vec3(.004,.006,.012)+vec3(.03,.055,.12)*f*.95;return c+vec3(.05,.07,.13)*pow(f,3.)*.7;}
vec3 first(vec2 u,float q){vec3 c=dark(u,q+1.);float lit=smoothstep(-.6,.5,q);for(int k=0;k<2;k++){float sc=k==0?2.6:5.2;vec2 g=u*sc+float(k)*7.3;vec2 i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=i+vec2(x,y);float id=h(o+float(k)*9.);if(id>.62)continue;vec2 d=g-o-.5-.36*(h2(o+3.)*2.-1.);float on=smoothstep(id*1.5,id*1.5+.16,lit*1.05);if(on<=0.)continue;float r=length(d);float sz=(k==0?.013:.006)*(0.5+h(o+8.));
  float b=.28*on*(.6+.4*h(o+1.));float shell=smoothstep(b,b*.75,r)*smoothstep(b*.35,b,r);c+=vec3(.10,.2,.42)*shell*(k==0?.8:.35);c+=vec3(.72,.85,1.)*on*sz/(r*r+.0016)*.22;c+=vec3(.6,.75,1.)*on*sz*.05*(1./(abs(d.x)*60.+.3)+1./(abs(d.y)*60.+.3))*smoothstep(.4,.0,r);}}return c;}
vec3 spiral(vec2 d,float id,float sz){float a=6.28*id;d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;d.y/=mix(.3,.9,h(vec2(id,2.)));float r=length(d)/sz;if(r>1.6)return vec3(0.);float t=atan(d.y,d.x);float arm=.5+.5*cos(2.*t-5.5*log(r+.06)+6.28*id);float disc=exp(-r*3.2);vec3 c=mix(vec3(.5,.65,1.),vec3(1.,.82,.6),smoothstep(.6,.0,r));return c*(disc*(.25+1.1*arm)+exp(-r*r*40.)*1.3);}
vec3 web(vec2 u,float q){vec2 v=u*(1.25-.12*q);float e=ridge(v+.5*fbm(v*1.7));float f=pow(e,5.);vec3 c=vec3(.006,.006,.014)+vec3(.16,.10,.28)*f+vec3(.75,.5,.36)*pow(e,10.)*.5;for(int k=0;k<2;k++){float sc=k==0?1.9:4.6;vec2 g=v*sc+float(k)*3.7;vec2 i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=i+vec2(x,y);float id=h(o+float(k)*5.);if(id>(k==0?.7:.6))continue;vec2 d=g-o-.5-.34*(h2(o+6.)*2.-1.);float gr=smoothstep(-.8,.5,q-.4*id);c+=spiral(d,h(o+2.),(k==0?.34:.2)*gr+.02)*(k==0?1.:.45);}}return c;}
vec3 sun(vec2 u,float q){vec2 s=u-vec2(.62,.12);vec2 k=mat2(.96,.28,-.28,.96)*s;k.y*=3.6;float r=length(k);float t=atan(k.y,k.x);float w=fbm(vec2(r*9.,t*.8+q*.3))*.5+fbm(vec2(r*28.,3.))*.5;float form=smoothstep(-.7,.5,q);float gap=1.-form*.82*(smoothstep(.05,.0,abs(r-.75))+smoothstep(.05,.0,abs(r-1.15))+smoothstep(.06,.0,abs(r-1.7)));
 vec3 c=vec3(.004,.005,.010)+vec3(.95,.5,.2)*w*exp(-abs(r-.5)*1.4)*.85*clamp(gap,0.,1.)*smoothstep(.35,.55,r)+vec3(.35,.25,.3)*w*exp(-r*.8)*.28*gap;
 for(int j=0;j<3;j++){float rr=j==0?.75:j==1?1.15:1.7;float a=(j==0?2.5:j==1?3.5:4.3)+q*(.5/rr);vec2 pos=rr*vec2(cos(a),sin(a));vec2 d=k-pos;d.y/=3.6;float l=length(d);float sz=(j==0?.02:j==1?.045:.034)*form;float lam=clamp(dot(normalize(vec2(-pos.x,-pos.y/3.6)),normalize(d+1e-4)),-1.,1.);c=mix(c,mix(vec3(.03,.02,.02),j==1?vec3(.95,.75,.52):vec3(.62,.6,.72),.5+.5*lam),smoothstep(sz,sz-.004,l)*step(.005,sz));}
 float d=length(s);float R0=.34;float gran=fbm(s*26.)*.22+fbm(s*9.)*.16;float mu=sqrt(max(0.,1.-d*d/(R0*R0)));vec3 disc=mix(vec3(1.,.42,.06),vec3(1.,.93,.7),mu)*(.72+gran);c=mix(c,disc,smoothstep(R0,R0-.006,d));c+=vec3(1.,.55,.18)*exp(-max(0.,d-R0)*6.)*.42*step(R0-.006,d);return c;}
vec3 night(vec2 u,float q){float y=u.y+.5;vec3 c=mix(vec3(.030,.042,.075),vec3(.006,.009,.02),smoothstep(.0,.9,y));return c+vec3(.10,.07,.05)*exp(-max(y,0.)*9.);}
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
