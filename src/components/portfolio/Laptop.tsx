import { useRef } from "react";
import type { ReactNode } from "react";
import type { DetailImg } from "@/data/portfolio";

/** A laptop with the picture on its screen. It tilts a little toward the cursor on devices with a mouse. */
export function Laptop({ image, tilt = true, priority = false, screen }: { image: DetailImg; tilt?: boolean; priority?: boolean; screen?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (!tilt || e.pointerType !== "mouse" || !ref.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  const light = image.fit === "contain";
  return (
    <div className="laptop-scene" onPointerMove={move} onPointerLeave={leave}>
      <div ref={ref} className="laptop">
        <div className="laptop-lid">
          <div className="laptop-screen" style={{ background: light ? "#fff" : "#000" }}>
            {screen ?? <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              draggable={false}
              className={`h-full w-full ${light ? "object-contain" : "object-cover object-top"}`}
            />}
            <span className="laptop-glare" />
          </div>
          <span className="laptop-cam" />
          <div className="laptop-chin">MacBook Pro</div>
        </div>
        <div className="laptop-base"><span className="laptop-notch" /></div>
      </div>
      <div className="laptop-shadow" />
    </div>
  );
}
