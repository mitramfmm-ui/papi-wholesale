import { useRef, type MouseEvent } from "react";
import { Icon } from "./Icon";

/** Resting camera angle of the scene, in degrees. */
const REST = { rx: -16, ry: -34 };

/** [x, y, z, red label?] — bottom, middle and top layers of the stack */
const GX = 68; // half carton width + 2px gap
const GZ = 54; // half carton depth + 2px gap
const cartons: [number, number, number, boolean?][] = [
  [-GX, 60, -GZ], [GX, 60, -GZ], [-GX, 60, GZ, true], [GX, 60, GZ],
  [-GX, -38, -GZ], [GX, -38, -GZ], [-GX, -38, GZ], [GX, -38, GZ, true],
  [-GX, -136, -GZ], [7, -136, 22, true],
];

function Carton({ x, y, z, red }: { x: number; y: number; z: number; red?: boolean | undefined }) {
  return (
    <div
      className={`carton${red ? " carton--red" : ""}`}
      style={{ "--x": `${x}px`, "--y": `${y}px`, "--z": `${z}px` } as React.CSSProperties}
    >
      <div className="face c-front">
        <div className="c-label">
          <div className="c-label__row">
            <span className="c-brand">پاپی</span>
            <span className="c-weight">۱۵ کیلو × ۲</span>
          </div>
          <div className="c-label__row">
            <span className="c-desc">
              غذای خشک سگ
              <br />
              بالغ · مرغ و برنج
            </span>
            <Icon name="arrowsUp" />
          </div>
        </div>
      </div>
      <div className="face c-back" />
      <div className="face c-right">
        <Icon name="paw" />
      </div>
      <div className="face c-left" />
      <div className="face c-top" />
    </div>
  );
}

/** Pallet of cartons in CSS 3D. Tilts toward the mouse on devices that hover. */
export function Pallet3D() {
  const sceneRef = useRef<HTMLDivElement>(null);

  const canTilt = () =>
    window.matchMedia("(hover: hover)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Write CSS variables directly so mouse moves don't re-render React.
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const scene = sceneRef.current;
    if (!scene || !canTilt()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    scene.style.setProperty("--ry", `${REST.ry + px * 40}deg`);
    scene.style.setProperty("--rx", `${REST.rx - py * 14}deg`);
  };
  const onLeave = () => {
    sceneRef.current?.style.removeProperty("--ry");
    sceneRef.current?.style.removeProperty("--rx");
  };

  return (
    <div className="hero__stage" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="stage__circle" aria-hidden="true" />
      <div className="stage__ring" aria-hidden="true" />
      <div className="stage__shadow" aria-hidden="true" />
      <div className="scene" ref={sceneRef} role="img" aria-label="پالت کارتن‌های غذای پاپی">
        <div className="pallet" aria-hidden="true">
          <div className="face p-front">
            <span />
            <span />
          </div>
          <div className="face p-back" />
          <div className="face p-right" />
          <div className="face p-left" />
          <div className="face p-top" />
        </div>

        {cartons.map(([x, y, z, red], i) => (
          <Carton key={i} x={x} y={y} z={z} red={red} />
        ))}

        <div className="float-card float-card--a" aria-hidden="true">
          <span className="float-card__icon float-card__icon--red">۱۸٪</span>
          <span>
            <strong>تخفیف پلکانی</strong>
            <small>بیشتر بخر، کمتر بپرداز</small>
          </span>
        </div>
        <div className="float-card float-card--b" aria-hidden="true">
          <span className="float-card__icon">
            <Icon name="truck" />
          </span>
          <span>
            <strong>ارسال بار به ۳۱ استان</strong>
            <small>با بیمه و کد رهگیری</small>
          </span>
        </div>
      </div>
    </div>
  );
}
