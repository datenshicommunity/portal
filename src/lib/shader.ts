import { type Frame, redraw, subscribeInView } from "./scene";

type Uniforms = Record<string, number | [number, number]>;

/**
 * Prepares a canvas that is filled by one fragment shader. Colours have to be multiplied by their alpha: some graphics cards
 * add the colour of a transparent pixel as light, even when the canvas asks for the other format.
 * Null when the browser has no WebGL.
 */
function createShader(canvas: HTMLCanvasElement, source: string): ((uniforms: Uniforms) => void) | null {
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  const program = gl?.createProgram();
  if (!gl || !program) return null;

  const attach = (type: number, code: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  };
  attach(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}");
  attach(gl.FRAGMENT_SHADER, source);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const locations = new Map<string, WebGLUniformLocation | null>();
  return (uniforms) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    for (const [name, value] of Object.entries(uniforms)) {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
      const location = locations.get(name)!;
      if (typeof value === "number") gl.uniform1f(location, value);
      else gl.uniform2f(location, value[0], value[1]);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/**
 * Draws a shader while its canvas is near the screen. `uniforms` is asked on every frame, and `null` keeps the last picture,
 * which does not exist yet when `fresh` is true.
 * The browser allows few WebGL contexts, so one is only made for a canvas somebody sees, and given back after that.
 */
export function runShader(
  canvas: HTMLCanvasElement,
  source: string,
  uniforms: (frame: Frame, fresh: boolean) => Uniforms | null,
): () => void {
  let draw: ReturnType<typeof createShader> | undefined;
  const onLost = (e: Event) => {
    e.preventDefault();
    draw = null;
  };
  const onRestored = () => {
    draw = undefined;
    redraw();
  };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);
  const stop = subscribeInView(canvas, (frame) => {
    const fresh = draw === undefined;
    if (draw === undefined) draw = createShader(canvas, source);
    const values = draw && uniforms(frame, fresh);
    if (values) draw!(values);
  });
  return () => {
    stop();
    canvas.removeEventListener("webglcontextlost", onLost);
    canvas.removeEventListener("webglcontextrestored", onRestored);
    // Strict mode runs effects twice on the same canvas, and that one is still needed.
    if (draw && !canvas.isConnected) canvas.getContext("webgl")?.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

/** Value noise and its fractal sum, shared by the sky and the mist. */
export const NOISE = `
// Random numbers from whole numbers only, all small enough to be exact. The usual fract() tricks depend on how a graphics card
// rounds, and then neighbouring cells disagree and the clouds get torn edges.
float w(float x){return x-289.*floor((x+.5)/289.);}
float o(float x){return w((34.*w(x)+1.)*w(x));}
float h(vec2 p){p=floor(p+.5);return o(o(p.x)+p.y)/289.;}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
`;
