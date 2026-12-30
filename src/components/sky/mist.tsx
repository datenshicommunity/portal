import { useEffect, useRef } from "react";
import { cn } from "@/lib/uiUtils";
import { struggling, subscribeInView } from "@/lib/scene";
import { createShader, NOISE } from "@/lib/shader";

const MIST = `precision highp float;uniform vec2 r;uniform float t;${NOISE}
void main(){
  vec2 u=gl_FragCoord.xy/r,p=gl_FragCoord.xy/r.y;
  float a=fb(p*1.6+vec2(t*.045,-t*.015)),b=fb(p*vec2(2.3,3.1)+a*1.3+vec2(t*.06,0.));
  // How deep this point lies below the top of the clouds. The lowest part is always covered.
  float d=max(.6+(b-.5)*1.1+(a-.5)*.5,.3)-u.y;
  vec3 col=mix(vec3(.70,.52,1.),vec3(.20,.10,.44),smoothstep(0.,.42,d));
  col+=(b-.5)*vec3(.34,.24,.52);
  // The lowest part has the colour of the page, so the clouds have no lower edge.
  gl_FragColor=vec4(mix(vec3(.043,.027,.094),col,smoothstep(0.,.5,u.y)),smoothstep(0.,.24,d));
}`;

/** Clouds in front of a character. They cover the edge where the drawing ends. */
export default function Mist({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const draw = createShader(canvas, MIST);
    if (!draw) return;
    let next = 0;
    return subscribeInView(canvas, ({ time }) => {
      if (time < next || (struggling && next)) return;
      next = time + 1 / 31;
      const width = Math.round(canvas.clientWidth * 0.4);
      const height = Math.round(canvas.clientHeight * 0.4);
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      draw({ r: [width, height], t: time });
    });
  }, []);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-x-0 bottom-0 w-full", className)} />;
}
