"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { Sparkle } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { frameBudget } from "@/components/kit/frameBudget";
import { BEAD_FRAGMENT, BEAD_VERTEX, BeadCloud, StirField } from "@/components/kit/beadCloud";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import RevealCircleButton from "@/components/showcase/RevealCircleButton";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ParticleShape = "screen" | "code" | "pen" | "bag" | "chart" | "globe" | "menu";

export type ParticleBentoItem = {
  title?: string;
  description?: string;
  tags?: string[];
  shape: ParticleShape;
  href?: string;
};

type ParticleBentoProps = {
  items?: ParticleBentoItem[];
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
  still?: boolean;
};

const DEFAULT_ITEMS: ParticleBentoItem[] = [
  { title: "Online presence", shape: "screen" },
  { title: "Custom tools", shape: "code" },
  { title: "Brand and design", shape: "pen" },
  { title: "Sales and bookings", shape: "bag" },
  { title: "Steady growth", shape: "chart" },
];

const TINTED_FRAGMENT = `uniform vec3 uTint;
${BEAD_FRAGMENT.replace("vec3(0.88, 0.88, 0.89)", "uTint")}`;
const SPANS = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2"];

const DRAW: Record<ParticleShape, (ctx: CanvasRenderingContext2D) => void> = {
  screen: (ctx) => {
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.roundRect(56, 96, 400, 320, 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(56, 168);
    ctx.lineTo(456, 168);
    ctx.stroke();
    [108, 148, 188].forEach((x) => {
      ctx.beginPath();
      ctx.arc(x, 132, 12, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.beginPath();
    ctx.roundRect(104, 212, 150, 160, 18);
    ctx.roundRect(282, 212, 126, 66, 16);
    ctx.roundRect(282, 300, 126, 72, 16);
    ctx.fill();
  },
  code: (ctx) => {
    ctx.lineWidth = 40;
    ctx.beginPath();
    ctx.moveTo(186, 140);
    ctx.lineTo(82, 256);
    ctx.lineTo(186, 372);
    ctx.moveTo(326, 140);
    ctx.lineTo(430, 256);
    ctx.lineTo(326, 372);
    ctx.moveTo(292, 104);
    ctx.lineTo(220, 408);
    ctx.stroke();
  },
  pen: (ctx) => {
    ctx.beginPath();
    ctx.moveTo(256, 58);
    ctx.lineTo(392, 258);
    ctx.quadraticCurveTo(330, 370, 256, 456);
    ctx.quadraticCurveTo(182, 370, 120, 258);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(256, 250, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(256, 280);
    ctx.lineTo(256, 460);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
  },
  bag: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(104, 188, 304, 268, 34);
    ctx.fill();
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.arc(256, 196, 84, Math.PI, 0);
    ctx.stroke();
  },
  chart: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(84, 334, 76, 112, 12);
    ctx.roundRect(190, 276, 76, 170, 12);
    ctx.roundRect(296, 206, 76, 240, 12);
    ctx.fill();
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(84, 250);
    ctx.lineTo(210, 160);
    ctx.lineTo(290, 206);
    ctx.lineTo(414, 92);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(448, 62);
    ctx.lineTo(446, 152);
    ctx.lineTo(360, 66);
    ctx.closePath();
    ctx.fill();
  },
  globe: (ctx) => {
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.arc(256, 256, 180, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(256, 256, 78, 180, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(76, 256);
    ctx.lineTo(436, 256);
    ctx.moveTo(110, 166);
    ctx.lineTo(402, 166);
    ctx.moveTo(110, 346);
    ctx.lineTo(402, 346);
    ctx.stroke();
  },
  menu: (ctx) => {
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.roundRect(104, 68, 304, 376, 36);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(156, 134, 200, 48, 14);
    ctx.fill();
    [232, 294, 356].forEach((y, idx) => {
      ctx.beginPath();
      ctx.roundRect(156, y, idx === 2 ? 132 : 172, 30, 12);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(348, y + 15, 14, 0, Math.PI * 2);
      ctx.fill();
    });
  },
};

function makeShapeGeometry(shape: ParticleShape, count: number, width: number) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return new THREE.BufferGeometry();

  const paint = () => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    DRAW[shape](ctx);
  };
  paint();
  const mask = ctx.getImageData(0, 0, size, size).data;
  ctx.filter = "blur(14px)";
  paint();
  ctx.filter = "none";
  const height = ctx.getImageData(0, 0, size, size).data;

  const filled: number[] = [];
  for (let i = 0; i < size * size; i++) if (mask[i * 4] > 128) filled.push(i);
  if (filled.length === 0) return new THREE.BufferGeometry();

  const positions = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const scale = width / size;
  for (let i = 0; i < count; i++) {
    const px = filled[Math.floor(Math.random() * filled.length)];
    const x = (px % size) + Math.random() - 0.5;
    const y = Math.floor(px / size) + Math.random() - 0.5;
    const h = height[px * 4] / 255;
    positions[i * 3] = (x - size / 2) * scale;
    positions[i * 3 + 1] = (size / 2 - y) * scale;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * Math.sqrt(h) * width * 0.08;
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * width * 0.9;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = Math.sin(a) * r * 0.7;
    scatter[i * 3 + 2] = (Math.random() - 0.5) * width;
    randoms[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.computeBoundingSphere();
  return geometry;
}

const ParticleBento = ({
  items = DEFAULT_ITEMS,
  label,
  title,
  mutedTitle,
  description,
  primaryButton,
  secondaryButton,
  ariaLabel,
  className,
  still = false,
}: ParticleBentoProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const { ease, base } = useKitMotion();

  useEffect(() => {
    const host = hostRef.current;
    const grid = gridRef.current;
    if (!host || !grid) return;

    const renderer = createRenderer({ antialias: true, alpha: true });
    if (!renderer) return;
    const budget = frameBudget();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    renderer.setScissorTest(true);

    const foreground = getComputedStyle(host).getPropertyValue("--foreground").trim();
    const tint = new THREE.Color(0.88, 0.88, 0.89);
    if (foreground) tint.setStyle(foreground, THREE.SRGBColorSpace);
    const isMobile = window.innerWidth < 768;
    const SHAPE_W = 3.1;

    const makeShape = (item: ParticleBentoItem) => {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6.5;
      const geometry = makeShapeGeometry(item.shape, isMobile ? 3200 : items.length > 3 ? 3800 : 5200, SHAPE_W);
      const home = (geometry.attributes.position.array as Float32Array).slice();
      const cloud = new BeadCloud(home, geometry.attributes.aScatter.array as Float32Array, geometry.attributes.aRandom.array as Float32Array, 3);
      const depth = new Float32Array(cloud.count);
      for (let k = 0; k < cloud.count; k++) depth[k] = home[k * 3 + 2];
      geometry.setAttribute("aDepth", new THREE.BufferAttribute(depth, 1));
      const positions = new THREE.BufferAttribute(cloud.pos, 3);
      positions.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute("position", positions);
      const material = new THREE.ShaderMaterial({
        vertexShader: BEAD_VERTEX,
        fragmentShader: TINTED_FRAGMENT,
        uniforms: {
          uSize: { value: 0.038 },
          uScale: { value: 1 },
          uForm: { value: 0 },
          uDepthTone: { value: 1.2 },
          uTime: { value: 0 },
          uDrift: { value: reduce ? 0 : 0.01 },
          uAlpha: { value: 1 },
          uTint: { value: tint },
        },
        transparent: true,
      });
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);
      return {
        scene,
        camera,
        geometry,
        material,
        points,
        group,
        cloud,
        positions,
        field: new StirField(),
        ndc: new THREE.Vector2(9, 9),
        inside: false,
        seenAt: -1,
      };
    };

    const shapes: ReturnType<typeof makeShape>[] = [];
    let buildTimer = 0;
    const build = (i: number) => {
      shapes[i] = makeShape(items[i]);
      if (i + 1 < items.length) buildTimer = window.setTimeout(() => build(i + 1), 0);
    };
    if (items.length) buildTimer = window.setTimeout(() => build(0), 0);

    const rects: { x: number; y: number; w: number; h: number }[] = [];
    const near: boolean[] = [];
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 1.75) * budget.scale();
      renderer.setPixelRatio(dpr);
      renderer.setSize(grid.clientWidth, grid.clientHeight, false);
      const g = grid.getBoundingClientRect();
      slotRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        rects[i] = { x: r.left - g.left, y: g.bottom - r.bottom, w: r.width, h: r.height };
      });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(grid);

    const listeners: Array<() => void> = [];
    slotRefs.current.forEach((slot, i) => {
      const card = slot?.closest("li");
      if (!slot || !card) return;
      const move = (e: PointerEvent) => {
        const shape = shapes[i];
        if (!shape) return;
        const r = slot.getBoundingClientRect();
        shape.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        shape.inside = true;
      };
      const leave = () => {
        const shape = shapes[i];
        if (!shape) return;
        shape.inside = false;
        shape.ndc.set(9, 9);
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      listeners.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "0px 0px 60% 0px" });
    io.observe(grid);
    const slotIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => (near[slotRefs.current.indexOf(e.target as HTMLDivElement)] = e.isIntersecting)),
      { rootMargin: "0px 0px 60% 0px" },
    );
    slotRefs.current.forEach((slot) => slot && slotIo.observe(slot));

    let lost = false;
    let lastDrawn = -1;
    const canvasEl = renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || lost || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      shapes.forEach((shape, i) => {
        const r = rects[i];
        if (!r || !near[i] || r.w === 0) return;

        if (shape.seenAt < 0) shape.seenAt = now;
        const u = shape.material.uniforms;
        const form = reduce ? 1 : Math.min(1, (now - shape.seenAt) / 700);
        u.uForm.value = form;

        shape.camera.aspect = r.w / r.h;
        shape.camera.position.z = Math.max(6.5, 6.5 / Math.min(1, shape.camera.aspect * 1.1));
        shape.camera.updateProjectionMatrix();
        shape.camera.updateMatrixWorld();
        u.uScale.value = (r.h * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(shape.camera.fov / 2)));

        if (!reduce && !still) shape.group.rotation.set(Math.sin(now / 2300 + i) * 0.08, Math.sin(now / 2900 + i * 1.7) * 0.22, 0);
        shape.group.updateMatrixWorld(true);

        shape.field.update(dt, shape.inside && form > 0.6 ? { u: (shape.ndc.x + 1) / 2, v: (shape.ndc.y + 1) / 2 } : null, shape.camera.aspect);
        const viewH = 2 * shape.camera.position.z * Math.tan(THREE.MathUtils.degToRad(shape.camera.fov / 2));
        u.uTime.value = still ? 0 : now / 1000;
        if (shape.cloud.step(dt, now, shape.field, shape.points, shape.camera, { x: viewH * shape.camera.aspect, y: viewH }, form)) {
          shape.positions.needsUpdate = true;
        }

        renderer.setViewport(r.x, r.y, r.w, r.h);
        renderer.setScissor(r.x, r.y, r.w, r.h);
        renderer.render(shape.scene, shape.camera);
      });
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(buildTimer);
      listeners.forEach((off) => off());
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      slotIo.disconnect();
      shapes.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
      releaseRenderer(renderer);
      renderer.domElement.remove();
    };
  }, [items, still]);

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  const hasHeader = Boolean(label || title || description || primaryButton || secondaryButton);
  const row = items.length % 3 === 0;
  const dense = items.length > 3;

  return (
    <section aria-label={ariaLabel || title || label || "Services"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {hasHeader && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
            <div className="min-w-0">
              {label && (
                <motion.div {...rise(0)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[length:var(--text-small)] text-foreground/85">
                  <Sparkle size={12} fill="currentColor" aria-hidden="true" />
                  <p>{label}</p>
                </motion.div>
              )}
              {title && (
                <MutedAccentTitle text={title} muted={mutedTitle} as="h2" className="mt-5 max-w-[18ch] text-[length:var(--text-h1)]" />
              )}
            </div>
            {(description || primaryButton || secondaryButton) && (
              <div className="min-w-0">
                {description && (
                  <motion.p {...rise(0.12)} className="text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
                    {description}
                  </motion.p>
                )}
                {(primaryButton || secondaryButton) && (
                  <motion.div {...rise(0.18)} className="mt-6 flex flex-wrap gap-3">
                    {primaryButton && (
                      <RevealCircleButton
                        href={primaryButton.href}
                        text={primaryButton.text}
                        variant="primary"
                      />
                    )}
                    {secondaryButton && (
                      <RevealCircleButton
                        href={secondaryButton.href}
                        text={secondaryButton.text}
                        variant="secondary"
                      />
                    )}
                  </motion.div>
                )}
              </div>
            )}
          </div>
        )}

        <div ref={gridRef} className={cn("relative", hasHeader && "mt-[clamp(2rem,4vw,3.5rem)]")}>
          <div ref={hostRef} className="pointer-events-none absolute inset-0 z-10" />

          <ul className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-6">
            {items.map((item, i) => {
              const isHeroCard = !row && i === 0;
              return (
                <motion.li
                  key={`${item.title ?? item.shape}-${i}`}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-5%" }}
                  transition={{ duration: base, ease, delay: (i % 3) * 0.08 }}
                  className={cn(
                    "kit-card group relative flex min-w-0 flex-col overflow-hidden ring-1 ring-inset ring-transparent transition-[box-shadow,background-color] duration-500 hover:bg-muted/60 hover:ring-foreground/15",
                    row ? "md:col-span-2" : SPANS[i % SPANS.length],
                  )}
                >
                  <div
                    ref={(el) => {
                      slotRefs.current[i] = el;
                    }}
                    className={cn(
                      "relative w-full",
                      row
                        ? dense
                          ? "aspect-[16/9]"
                          : "aspect-[16/9] md:aspect-[16/10]"
                        : isHeroCard
                          ? "aspect-[16/9] md:aspect-[16/8]"
                          : "aspect-[16/11]",
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle,color-mix(in_srgb,var(--foreground)_8%,transparent)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
                    />
                    <p
                      aria-hidden="true"
                      className="pointer-events-none absolute left-5 top-4 text-[length:var(--text-label)] tabular-nums text-muted-foreground"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </p>
                  </div>
                  {(item.title || item.description || (item.tags && item.tags.length > 0)) && (
                    <div className={cn("flex flex-1 flex-col gap-3 px-6 pb-6 pt-0", !dense && "md:px-8 md:pb-8")}>
                      {item.title && (
                        <h3
                          className={cn(
                            "text-balance font-medium leading-[1.15] tracking-[-0.02em] text-foreground [overflow-wrap:anywhere]",
                            isHeroCard ? "text-[length:var(--text-h2)]" : "text-[length:var(--text-h3)]",
                          )}
                        >
                          {item.href ? (
                            <a href={item.href} className="transition-colors hover:text-foreground/80">
                              {item.title}
                            </a>
                          ) : (
                            item.title
                          )}
                        </h3>
                      )}
                      {item.description && (
                        <p className="max-w-[46ch] text-balance text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                      {item.tags && item.tags.length > 0 && (
                        <div className="mt-auto flex flex-wrap gap-2 pt-2">
                          {item.tags.map((tag) => (
                            <p
                              key={tag}
                              className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-[length:var(--text-label)] leading-[1.2] text-foreground/80"
                            >
                              {tag}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ParticleBento;
