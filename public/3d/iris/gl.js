/* One full-screen quad. It draws a film frame, moved along the measured motion
   towards the next frame (so a 120-frame film looks continuous at any scroll
   speed) and, where the picture rests, a sharper still over it. */

const VERT = `#version 300 es
in vec2 p;out vec2 s;void main(){s=p*.5+.5;gl_Position=vec4(p,0,1);}`;

const FRAG = `#version 300 es
precision highp float;in vec2 s;out vec4 o;
uniform sampler2D film,filmB,flow,hi,deA,deB;uniform vec3 mv;uniform vec4 fit,turn,lens;uniform float hiA,blur;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
/* where a point of the picture goes when the visitor turns the watch: known from its depth. turn = yaw, pitch, depth scale of A and B */
vec2 go(vec2 u){vec2 f=mv.y>0.?(texture(flow,u).rg*255.-128.)/127.*mv.y:vec2(0);
 float r=(texture(deA,u-mv.x*f).r*255.-128.)/127.*turn.z;if(mv.x>0.)r=mix(r,(texture(deB,u+(1.-mv.x)*f).r*255.-128.)/127.*turn.w,mv.x);
 vec2 n=vec2(u.x*2.-1.,1.-u.y*2.),q=n/lens.xy;
 /* calmer towards the edge of the picture: there is nothing rendered beyond it */
 vec2 e=mix(vec2(lens.z),vec2(1),smoothstep(vec2(0),vec2(.36),min(u,1.-u)));return (r*turn.xy+q*dot(q,turn.xy))*lens.xy*vec2(.5,-.5)*e.x*e.y;}
/* the black and silver look: green turns black, gold turns silver, the blue spiral and the rubies stay (film/tone.py does the same to the photographs) */
vec3 tone(vec3 c){float m=max(c.r,max(c.g,c.b))+.004,k=clamp((c.g-max(c.r,c.b*.9))/(c.g+.02)*3.2,0.,1.),
 x=dot(c,vec3(.3,.59,.11))*mix(1.,1.45,smoothstep(-.1,.6,1.-min(c.r,min(c.g,c.b))/m));x=mix(x,smoothstep(0.,1.,x),.75);if(x>.7)x=.7+.3*(1.-exp(-(x-.7)/.3));   /* polished: deep darks, highlights that roll off */
 float n=mix(x,1.15*pow(dot(c,vec3(.3,.5,.2)),1.2),k),
 e=max(smoothstep(.12,.4,(c.b-max(c.r,c.g))/m),smoothstep(.25,.5,(c.r-c.g)/m)*smoothstep(-.1,.02,(c.b-c.g)/m));
 return clamp(mix(n*mix(vec3(.93,.985,1.09),vec3(1.012,1.,.975),smoothstep(.1,.8,n)),c*1.25,e),0.,1.);}
/* a little light spills from the brightest metal */
float spill(vec2 u){float b=0.,j=h(gl_FragCoord.xy+3.)*6.283;for(int i=0;i<10;i++){float a=float(i)*2.4+j,r=.003+.0021*float(i);
 b+=smoothstep(.5,.72,dot(texture(film,u+vec2(cos(a),sin(a)*mv.z)*r).rgb,vec3(.3,.59,.11)));}return b*.1;}
void main(){
 vec2 u=(vec2(s.x,1.-s.y)-.5)*fit.xy+fit.zw,fl=vec2(0);float w=mv.x;
 if(dot(turn.xy,turn.xy)>1e-9){vec2 t=u;for(int i=0;i<3;i++)u=t-go(u);}
 /* the motion comes from the 3D model: r,g = the way from this frame to the next, b = a surface only one of them can see */
 if(mv.y>0.){vec3 m=texture(flow,u).rgb*255.-128.;fl=m.rg/127.*mv.y;float o=clamp(m.b/100.,-1.,1.),q=mv.x*mv.x,r=1.-mv.x;r*=r;
  w+=max(-o,0.)*(q*q*mv.x-mv.x)+max(o,0.)*(1.-r*r*(1.-mv.x)-mv.x);}
 vec3 c=texture(film,u-mv.x*fl).rgb;if(mv.x>0.)c=mix(c,texture(filmB,u+(1.-mv.x)*fl).rgb,w);
 /* an open shutter: what moves fast is drawn out along its way, as a film camera would see it */
 if(blur>0.&&dot(fl,fl)*blur*blur>1e-6){float j=(h(gl_FragCoord.xy+7.)-.5)/6.;vec3 q=vec3(0);
  for(int i=0;i<6;i++){vec2 d=((float(i)+.5)/6.-.5+j)*blur*fl;vec3 a=texture(film,u-mv.x*fl+d).rgb;if(mv.x>0.)a=mix(a,texture(filmB,u+(1.-mv.x)*fl+d).rgb,w);q+=a*a;}
  c=sqrt(q/6.);}
 if(hiA>0.)c=mix(c,texture(hi,u).rgb,hiA);
 /* a trace of grain keeps the soft gradients of the set from banding */
 c=tone(c);c=1.-(1.-c)*(1.-.2*spill(u-mv.x*fl));c+=(h(gl_FragCoord.xy)-.5)*.012;o=vec4(c,1);}`;

export function createGL(canvas) {
  const g = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!g) return null;

  const shader = (type, text) => {
    const x = g.createShader(type);
    g.shaderSource(x, text);
    g.compileShader(x);
    if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x));
    return x;
  };
  const prog = g.createProgram();
  g.attachShader(prog, shader(g.VERTEX_SHADER, VERT));
  g.attachShader(prog, shader(g.FRAGMENT_SHADER, FRAG));
  g.bindAttribLocation(prog, 0, "p");
  g.linkProgram(prog);
  g.useProgram(prog);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);

  const soft = () => {
    const target = g.TEXTURE_2D;
    g.texParameteri(target, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.texParameteri(target, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(target, g.TEXTURE_WRAP_S, g.MIRRORED_REPEAT);
    g.texParameteri(target, g.TEXTURE_WRAP_T, g.MIRRORED_REPEAT);
  };
  const loc = (n) => g.getUniformLocation(prog, n);

  const tex = {};
  ["film", "filmB", "flow", "hi", "deA", "deB"].forEach((n, i) => {
    const t = (tex[n] = { t: g.createTexture(), i, w: 0, h: 0 });
    g.activeTexture(g.TEXTURE0 + i);
    g.bindTexture(g.TEXTURE_2D, t.t);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4));
    soft();
    g.uniform1i(loc(n), i);
  });
  const u = {};
  ["mv", "fit", "hiA", "turn", "lens", "blur"].forEach((n) => (u[n] = loc(n)));

  /* a few film frames stay on the graphics card; the least recently drawn one makes room */
  const slots = [...Array(7)].map(() => {
    const t = g.createTexture();
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D, t);
    soft();
    return { t, key: null, at: 0, w: 0, h: 0 };
  }), deep = slots.slice(0, 0);
  for (let i = 0; i < 4; i++) { const t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); soft(); deep.push({ t, key: null, at: 0, w: 0, h: 0 }); }
  let clock = 0;

  const put = (box, im) => {
    if (box.w === im.width && box.h === im.height) g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, g.RGBA, g.UNSIGNED_BYTE, im);
    else {
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
      box.w = im.width;
      box.h = im.height;
    }
  };

  return {
    flowOf: null,
    frame(unit, key, im, set = unit > 3 ? deep : slots) {
      let q = set.find((z) => z.key === key);
      g.activeTexture(g.TEXTURE0 + unit);
      if (q) g.bindTexture(g.TEXTURE_2D, q.t);
      else {
        q = set.reduce((a, b) => (a.at < b.at ? a : b));
        g.bindTexture(g.TEXTURE_2D, q.t);
        put(q, im);
        q.key = key;
      }
      q.at = ++clock;
    },
    upload(name, im) {
      g.activeTexture(g.TEXTURE0 + tex[name].i);
      put(tex[name], im);
    },
    draw(q) {
      g.viewport(0, 0, canvas.width, canvas.height);
      for (const k in q) {
        const v = q[k];
        if (!Array.isArray(v)) g.uniform1f(u[k], v);
        else if (v.length === 3) g.uniform3fv(u[k], v);
        else g.uniform4fv(u[k], v);
      }
      g.drawArrays(g.TRIANGLES, 0, 3);
    },
  };
}
