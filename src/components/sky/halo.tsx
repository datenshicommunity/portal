import { useEffect, useRef } from "react";
import { subscribeInView } from "@/lib/scene";
import { createShader } from "@/lib/shader";

// A golden ring in 3D. It leans towards the mouse.
const HALO = `precision highp float;uniform vec2 r,m;uniform float t;
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float d(vec3 p){p.yz*=R(-1.18+m.y*.16+sin(t*.8)*.05);p.xy*=R(m.x*.1);return length(vec2(length(p.xy)-1.,p.z))-.085;}
vec3 e(vec3 v){float y=v.y*.5+.5;vec3 c=mix(vec3(.28,.10,.02),vec3(1.,.70,.18),smoothstep(.1,.75,y));
  c+=vec3(1.,.93,.72)*smoothstep(.80,.97,y+.12*sin(v.x*4.+t*.9));
  return c+vec3(.75,.45,1.)*smoothstep(.6,1.,-v.y+.3*v.x)*.55;}
void main(){
  vec2 p=(gl_FragCoord.xy*2.-r)/r.y;vec3 o=vec3(0,0,5.2),v=normalize(vec3(p*.62,-2.7));
  float z=3.6,k,near=1.;bool hit=false;
  for(int i=0;i<44;i++){k=d(o+v*z);near=min(near,k);if(k<.004){hit=true;break;}z+=k*.9;if(z>6.8)break;}
  if(!hit){gl_FragColor=vec4(1.,.74,.3,smoothstep(.016,0.,near));return;}
  vec3 q=o+v*z;vec2 h=vec2(.002,0);
  vec3 n=normalize(vec3(d(q+h.xyy)-d(q-h.xyy),d(q+h.yxy)-d(q-h.yxy),d(q+h.yyx)-d(q-h.yyx)));
  float f=pow(1.-max(dot(n,-v),0.),3.);
  gl_FragColor=vec4(pow(e(reflect(v,n))+f*vec3(.6,.5,.36),vec3(.86)),1.);
}`;

export default function Halo({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const draw = createShader(canvas, HALO);
    if (!draw) return;
    return subscribeInView(canvas, ({ time, x, y }) => draw({ r: [canvas.width, canvas.height], m: [x, y], t: time }));
  }, []);

  return <canvas ref={ref} aria-hidden width={560} height={280} className={className} />;
}
