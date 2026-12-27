/* One full-screen quad. It draws a film frame, moved along the measured motion
   towards the next frame (so a 120-frame film looks continuous at any scroll
   speed) and, where the picture rests, a sharper still over it. */

const VERT = `#version 300 es
in vec2 p;out vec2 s;void main(){s=p*.5+.5;gl_Position=vec4(p,0,1);}`;

const FRAG = `#version 300 es
precision highp float;in vec2 s;out vec4 o;
uniform sampler2D film,filmB,flow,hi;uniform vec3 mv;uniform vec4 fit;uniform float hiA;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec2 u=(vec2(s.x,1.-s.y)-.5)*fit.xy+fit.zw,fl=vec2(0);
 if(mv.y>0.)fl=(texture(flow,u).rg*255.-128.)/127.*mv.y*vec2(1.,mv.z);
 vec3 c=texture(film,u-mv.x*fl).rgb;if(mv.x>0.)c=mix(c,texture(filmB,u+(1.-mv.x)*fl).rgb,mv.x);
 if(hiA>0.)c=mix(c,texture(hi,u).rgb,hiA);
 /* a trace of grain keeps the soft gradients of the set from banding */
 c+=(h(gl_FragCoord.xy)-.5)*.012;o=vec4(c,1);}`;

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
    g.texParameteri(target, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(target, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  };
  const loc = (n) => g.getUniformLocation(prog, n);

  const tex = {};
  ["film", "filmB", "flow", "hi"].forEach((n, i) => {
    const t = (tex[n] = { t: g.createTexture(), i, w: 0, h: 0 });
    g.activeTexture(g.TEXTURE0 + i);
    g.bindTexture(g.TEXTURE_2D, t.t);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4));
    soft();
    g.uniform1i(loc(n), i);
  });
  const u = {};
  ["mv", "fit", "hiA"].forEach((n) => (u[n] = loc(n)));

  /* a few film frames stay on the graphics card; the least recently drawn one makes room */
  const slots = [...Array(7)].map(() => {
    const t = g.createTexture();
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D, t);
    soft();
    return { t, key: null, at: 0, w: 0, h: 0 };
  });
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
    frame(unit, key, im) {
      let q = slots.find((z) => z.key === key);
      g.activeTexture(g.TEXTURE0 + unit);
      if (q) g.bindTexture(g.TEXTURE_2D, q.t);
      else {
        q = slots.reduce((a, b) => (a.at < b.at ? a : b));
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
