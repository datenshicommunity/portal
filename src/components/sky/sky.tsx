import { useEffect, useRef } from "react";
import { prefersStill, struggling, subscribe } from "@/lib/scene";
import { createShader, NOISE } from "@/lib/shader";

const SKY = `precision highp float;uniform vec2 r,m;uniform float t,s;${NOISE}
void main(){
  vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy*2.-r)/r.y;p+=m*.05;
  vec2 q=p;q.y-=s*2.4;
  float a=fb(q*.9+vec2(t*.018,0.)),b=fb(q*1.5+a*1.7+vec2(-t*.024,t*.01)),c=smoothstep(.36,.86,b);
  vec3 col=mix(vec3(.043,.027,.094),vec3(.13,.06,.30),u.y*.7+a*.35);
  col=mix(col,vec3(.36,.16,.74),c*.62);col+=vec3(.72,.36,.78)*pow(c,3.)*.34;
  col*=mix(.62,1.,smoothstep(-1.7,.6,p.x));
  vec2 g=q*17.,id=floor(g);float k=h(id),d=length(fract(g)-.5-(vec2(h(id+3.),h(id+7.))-.5)*.6);
  col+=step(.86,k)*smoothstep(.075,0.,d)*(.55+.45*sin(t*1.6+k*60.))*(1.-c)*.9;
  gl_FragColor=vec4(col+(h(gl_FragCoord.xy)-.5)*.012,1.);
}`;

/** One feather, drawn once and then only copied. */
function drawFeather(blur: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 90;
  canvas.height = 240;
  const x = canvas.getContext("2d")!;
  if (blur) x.filter = `blur(${blur}px)`;
  x.translate(45, 16);
  const fill = x.createLinearGradient(0, 0, 0, 205);
  fill.addColorStop(0, "#ffffff");
  fill.addColorStop(0.6, "#e2d0ff");
  fill.addColorStop(1, "#a77bf0");
  x.fillStyle = fill;
  x.fill(
    new Path2D(
      "M2 0C30 28 31 104 13 160L16 146L6 172L2 206L-3 172C-13 158 -20 140 -22 120L-15 126L-25 98C-27 58 -20 22 2 0Z",
    ),
  );
  x.strokeStyle = "rgba(110,70,190,.55)";
  x.lineWidth = 1.6;
  x.stroke(new Path2D("M1 8Q4 100 2 208"));
  return canvas;
}

// Far, near, and out of focus right in front of you.
const DEPTHS = [
  { blur: 0, scale: 0.13, fall: 13, alpha: 0.5 },
  { blur: 1.5, scale: 0.2, fall: 20, alpha: 0.6 },
  { blur: 5, scale: 0.46, fall: 38, alpha: 0.32 },
];

/** The night sky behind every page. `calm` is for pages with long texts: no feathers and a darker sky. */
export default function Sky({ calm }: { calm: boolean }) {
  const skyRef = useRef<HTMLCanvasElement>(null);
  const feathersRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = skyRef.current!;
    const draw = createShader(canvas, SKY);
    if (!draw) return;
    let next = 0;
    const size = () => {
      // Clouds are soft, so a small picture is enough. That keeps it light on integrated graphics.
      const k = Math.min(1, 1100 / window.innerWidth) * 0.6;
      canvas.width = Math.round(window.innerWidth * k);
      canvas.height = Math.round(window.innerHeight * k);
      next = 0;
    };
    size();
    window.addEventListener("resize", size);
    const stop = subscribe(({ time, scroll, x, y }) => {
      if (time < next || (struggling && next)) return;
      next = time + 1 / 31;
      const length = Math.max(1, document.body.scrollHeight - window.innerHeight);
      draw({ r: [canvas.width, canvas.height], m: [x, -y], t: time, s: Math.min(1, scroll / length) });
    });
    return () => {
      stop();
      window.removeEventListener("resize", size);
    };
  }, []);

  useEffect(() => {
    if (calm || prefersStill()) return;
    const canvas = feathersRef.current!;
    const x = canvas.getContext("2d")!;
    // Phones have text over the whole width, so the large ones stay small and faint there.
    const phone = window.innerWidth < 760;
    const sprites = DEPTHS.map(({ blur }) => drawFeather(blur));
    let width = 0;
    let height = 0;
    const size = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    size();
    window.addEventListener("resize", size);
    const feathers = Array.from({ length: phone ? 10 : 22 }, (_, i) => {
      const depth = i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
      return {
        depth,
        x: Math.random() * width,
        y: Math.random() * height,
        scale: DEPTHS[depth].scale * (0.75 + Math.random() * 0.6) * (phone && depth === 2 ? 0.55 : 1),
        fall: DEPTHS[depth].fall * (0.8 + Math.random() * 0.4),
        turn: Math.random() * 6.3,
        turning: 0.3 + Math.random() * 0.5,
        offset: Math.random() * 6.3,
      };
    });
    const stop = subscribe(({ dt, speed, x: mouse }) => {
      x.clearRect(0, 0, width, height);
      for (const f of feathers) {
        f.turn += dt * f.turning;
        f.y += (f.fall - speed * (0.03 + f.depth * 0.04)) * dt;
        f.x += Math.sin(f.turn * 1.3 + f.offset) * dt * (16 + f.depth * 12) - mouse * dt * f.depth * 8;
        if (f.y > height + 130) {
          f.y = -130;
          f.x = Math.random() * width;
        } else if (f.y < -140) f.y = height + 120;
        // The sideways squeeze makes a flat picture look like a feather that tumbles.
        const flip = 0.35 + 0.65 * Math.abs(Math.cos(f.turn * 0.8 + f.offset));
        x.setTransform(1, 0, 0, 1, f.x, f.y);
        x.rotate(Math.sin(f.turn + f.offset) * 0.9 + 0.5);
        x.scale(f.scale * flip, f.scale);
        x.globalAlpha = DEPTHS[f.depth].alpha * (phone ? 0.6 : 1);
        x.drawImage(sprites[f.depth], -45, -120);
      }
      x.setTransform(1, 0, 0, 1, 0, 0);
    });
    return () => {
      stop();
      window.removeEventListener("resize", size);
      x.clearRect(0, 0, width, height);
    };
  }, [calm]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(#1b0f3d,#0b0718)] print:hidden">
      <canvas ref={skyRef} className="absolute inset-0 size-full" />
      <canvas ref={feathersRef} className="absolute inset-0 size-full" />
      {calm && <div className="absolute inset-0 bg-background/75" />}
    </div>
  );
}
