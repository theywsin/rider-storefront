"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, ZoomIn } from "lucide-react";
import { DepthSurface } from "./depth-surface";
import { Button } from "./button";

const parts = ["بدنه", "طوقه‌ها", "زین", "دوشاخ"] as const;
type Part = typeof parts[number];
const palette = [
  { name: "اصلی", hex: "" }, { name: "قرمز", hex: "#ef3836" },
  { name: "آبی", hex: "#2885dc" }, { name: "سبز", hex: "#85c52a" },
  { name: "طلایی", hex: "#e5aa35" }, { name: "نقره‌ای", hex: "#bfc5ca" },
];
const bikes = [
  { name: "کوهستان HERO", src: "/home/hero-original.webp", saddle: [.29,.15], fork: [.74,.38,.82,.68], wheels: [[.21,.62,.155],[.77,.67,.193]] },
  { name: "کوهستان تریل", src: "/hero-bike.webp", saddle: [.61,.13], fork: [.29,.38,.22,.69], wheels: [[.22,.65,.19],[.77,.65,.19]] },
];
type Paint = Partial<Record<Part,string>>;
const number = new Intl.NumberFormat("fa-IR");
const interval = 6000;

// Coordinates are fractions of the uncropped product photograph.
function partAt(x: number, y: number, aspect: number, bike: typeof bikes[number], green: boolean): Part | undefined {
  const [sx,sy] = bike.saddle;
  if (((x-sx)/.09)**2 + ((y-sy)/.045)**2 < 1) return "زین";
  const [ax,ay,bx,by] = bike.fork;
  const dx = bx-ax, dy = (by-ay)/aspect;
  const t = Math.max(0, Math.min(1, ((x-ax)*dx+(y-ay)/aspect*dy)/(dx*dx+dy*dy)));
  if (Math.hypot(x-ax-t*dx,(y-ay)/aspect-t*dy)<.017) return "دوشاخ";
  for (const [cx,cy,r] of bike.wheels) {
    if (Math.abs(Math.hypot(x-cx,(y-cy)/aspect)-r)<.013) return "طوقه‌ها";
  }
  if (green) return "بدنه";
}

function PaintedBike({ index, paint }: { index: number; paint: Paint }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const bike = bikes[index];
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx) return;
    let cancelled = false;
    const photo = new Image();
    photo.onload = () => {
      if (cancelled) return;
      canvas.width = Math.min(960, photo.naturalWidth);
      canvas.height = Math.round(canvas.width * photo.naturalHeight / photo.naturalWidth);
      ctx.drawImage(photo,0,0,canvas.width,canvas.height);
      if (!Object.values(paint).some(Boolean)) return;
      const frame = ctx.getImageData(0,0,canvas.width,canvas.height);
      const pixels = frame.data;
      const colors = Object.fromEntries(Object.entries(paint).filter(([,hex])=>hex).map(([key,hex])=>[key,[1,3,5].map(start=>parseInt(hex.slice(start,start+2),16))]));
      for (let i=0;i<pixels.length;i+=4) {
        if (pixels[i+3]<32) continue;
        const [r,g,b] = [pixels[i],pixels[i+1],pixels[i+2]];
        const p = i/4;
        const part = partAt(p%canvas.width/canvas.width,Math.floor(p/canvas.width)/canvas.height,canvas.width/canvas.height,bike,g>r*1.04 && g>b*1.3);
        if (!part || !colors[part]) continue;
        const light = .28 + (.3*r+.59*g+.11*b)/255*.8;
        for(let channel=0;channel<3;channel++) pixels[i+channel]=colors[part][channel]*light;
      }
      ctx.putImageData(frame,0,0);
    };
    photo.src=bike.src;
    return () => { cancelled=true; };
  },[bike,paint]);
  return <canvas ref={ref} role="img" aria-label={bike.name} />;
}

const original: Paint = {};
export function HeroImage() {
  const [index,setIndex] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [part,setPart] = useState<Part>("بدنه");
  const [paints,setPaints] = useState<Record<number,Paint>>({});
  const [zoom,setZoom] = useState(false);
  const paint = paints[index] ?? original;
  useEffect(()=>{
    if (!playing) return;
    const timer=window.setInterval(()=>{setIndex(i=>(i+1)%bikes.length);setZoom(false);},interval);
    return ()=>window.clearInterval(timer);
  },[playing]);
  function slide(step:number) {
    setPlaying(false); setZoom(false); setIndex(i=>(i+step+bikes.length)%bikes.length);
  }
  return <section className="bike-studio" aria-label="پیش‌نمایش تعاملی دوچرخه">
    <div className="studio-photo" onPointerMove={event=>{
      if(!zoom || event.pointerType!=="mouse") return;
      const el=event.currentTarget, box=el.getBoundingClientRect();
      el.style.setProperty("--origin", ((event.clientX-box.left)/box.width*100)+"% "+((event.clientY-box.top)/box.height*100)+"%");
    }}>
      <DepthSurface className="hero-visual" kind="hero">
        <div className="hero-orbit" aria-hidden="true"/>
        <div className="studio-picture" data-zoom={zoom}><PaintedBike index={index} paint={paint}/></div>
      </DepthSurface>
    </div>
    <div className="studio-bar">
      <Button variant="ghost" size="icon" aria-label="مدل قبلی" onClick={()=>slide(-1)}><ChevronRight/></Button>
      <strong aria-live={playing?"off":"polite"}>{bikes[index].name} · {number.format(index+1)}/{number.format(bikes.length)}</strong>
      <Button variant="ghost" size="icon" aria-label="مدل بعدی" onClick={()=>slide(1)}><ChevronLeft/></Button>
      <Button variant="ghost" aria-pressed={playing} onClick={()=>setPlaying(!playing)}>{playing?"توقف":"پخش خودکار"}</Button>
      <Button variant="ghost" size="icon" aria-label="بزرگ‌نمایی" aria-pressed={zoom} onClick={()=>{setPlaying(false);setZoom(!zoom);}}><ZoomIn/></Button>
    </div>
    <div className="studio-settings">
      <label>انتخاب قطعه <select value={part} onChange={e=>{setPlaying(false);setPart(e.target.value as Part);}}>{parts.map(p=><option key={p}>{p}</option>)}</select></label>
      <div className="studio-swatches" role="group" aria-label={'رنگ '+part}>
        {palette.map(c=><button key={c.name} type="button" aria-label={c.name} title={c.name} aria-pressed={(paint[part]??"")===c.hex} onClick={()=>{setPlaying(false);setPaints(prev=>({...prev,[index]:{...prev[index],[part]:c.hex}}));}}><span style={{background:c.hex||"linear-gradient(135deg,#fff 48%,#555 50%)"}}/></button>)}
      </div>
      <Button variant="ghost" size="icon" aria-label="بازنشانی رنگ‌های این مدل" onClick={()=>{setPlaying(false);setPaints(prev=>({...prev,[index]:original}));}}><RotateCcw size={17}/></Button>
    </div>
  </section>;
}
