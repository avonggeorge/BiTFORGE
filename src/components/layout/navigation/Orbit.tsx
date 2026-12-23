import { useEffect, useRef } from "react";

// A projected bundle of fine filaments. Repaint only on selection or resize.
// The short entrance is composited in CSS, so the menu needs no frame loop.
export default function Orbit({ seed, colour }: {seed:number; colour:string}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const ctx = context;
    function draw() {
      if (!canvas?.clientWidth || !canvas.clientHeight) return;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.scale(ratio,ratio);
      ctx.translate(w/2,h/2);
      const size = Math.min(w*.46,h*.49);
      ctx.scale(size,size);
      const tau = Math.PI*2;
      const twist = 2 + (seed % 3);
      const offset = seed * .57;
      ctx.rotate(-.46+.15*Math.sin(offset));
      const glow = ctx.createRadialGradient(0,0,0,0,0,1.17);
      glow.addColorStop(0,"#3756ff0e");
      glow.addColorStop(.56,colour+"20");
      glow.addColorStop(1,"#3a46ed00");
      ctx.fillStyle = glow;
      ctx.fillRect(-1.2,-1.2,2.4,2.4);
      ctx.globalCompositeOperation = "lighter";
      const ink = ctx.createLinearGradient(-.76,-.54,.7,.68);
      ink.addColorStop(0,"#b581ff");
      ink.addColorStop(.25,"#435dfe");
      ink.addColorStop(.54,colour);
      ink.addColorStop(.81,"#3e6dff");
      ink.addColorStop(1,"#d2acff");
      ctx.strokeStyle = ink;
      for(let i=0;i<104;i++){
        const phase = tau*i/104;
        ctx.beginPath();
        for(let j=0;j<=240;j++){
          const t = tau*j/240;
          const turn = twist*t + offset;
          const r = .665 + .126*Math.sin(turn) + .226*Math.cos(phase+turn);
          const z = .31*Math.cos(turn) + .246*Math.sin(phase+turn);
          const x = r*Math.cos(t);
          const y = r*Math.sin(t)*.84 + z*.54;
          ctx.lineTo(x,y);
          if(j%19===0 && i%4===0){
            ctx.globalAlpha = .25+.35*(1+Math.cos(t+phase));
            ctx.fillStyle = "#c6efff";
            ctx.fillRect(x,y,.006,.006);
          }
        }
        ctx.closePath();
        ctx.globalAlpha = .19+.16*(1+Math.sin(phase));
        ctx.lineWidth = (i%13===0 ? 1.12 : .5)/size;
        ctx.stroke();
      }
      ctx.globalAlpha=.58;
      for(const sign of [-1,1]){
        ctx.beginPath();
        ctx.ellipse(0,0,1.08,.74,sign*.28,.18,4.9);
        ctx.lineWidth=.55/size;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(1.08*Math.cos(.18)*Math.cos(.28)-.74*Math.sin(.18)*Math.sin(sign*.28),
          1.08*Math.cos(.18)*Math.sin(sign*.28)+.74*Math.sin(.18)*Math.cos(.28),.014,0,tau);
        ctx.fill();
      }
    }
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  },[seed,colour]);
  return <canvas className="bf-orbit" ref={ref} aria-hidden="true" />;
}
