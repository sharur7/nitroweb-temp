"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass";
import { ArrowRight, Globe, Rocket, Shield } from "lucide-react";
import { ShineBorder, Timeline, type TimelineEntry } from "@/components/ui/shine-border";

gsap.registerPlugin(ScrollTrigger);

interface HorizonHeroSectionProps {
  registerUrl: string;
  docsUrl: string;
  prizeEvents: TimelineEntry[];
  prizeStats: Array<{ value: string; label: string }>;
}

export default function HorizonHeroSection({
  registerUrl,
  docsUrl,
  prizeEvents,
  prizeStats,
}: HorizonHeroSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [sceneReady, setSceneReady] = useState(false);

  const threeRefs = useRef<{
    scene: THREE.Scene | null;
    camera: THREE.PerspectiveCamera | null;
    renderer: THREE.WebGLRenderer | null;
    composer: EffectComposer | null;
    stars: THREE.Points[];
    nebula: THREE.Mesh | null;
    animationId: number | null;
    targetCameraX: number;
    targetCameraY: number;
    targetCameraZ: number;
  }>({
    scene: null,
    camera: null,
    renderer: null,
    composer: null,
    stars: [],
    nebula: null,
    animationId: null,
    targetCameraX: 0,
    targetCameraY: 30,
    targetCameraZ: 260,
  });

  useLayoutEffect(() => {
    const refs = threeRefs.current;
    const canvas = canvasRef.current;
    if (!canvas) return;

    refs.scene = new THREE.Scene();
    refs.scene.fog = new THREE.FogExp2(0x000000, 0.00025);

    refs.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    refs.camera.position.set(0, 20, 260);

    refs.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    refs.renderer.setClearColor(0x000000, 0);
    refs.renderer.setSize(window.innerWidth, window.innerHeight);
    refs.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    refs.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    refs.renderer.toneMappingExposure = 0.6;

    refs.composer = new EffectComposer(refs.renderer);
    refs.composer.addPass(new RenderPass(refs.scene, refs.camera));
    refs.composer.addPass(
      new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.8,
        0.4,
        0.85
      )
    );

    const createStarField = () => {
      if (!refs.scene) return;
      const starCount = 1800;
      for (let layer = 0; layer < 3; layer++) {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);

        for (let i = 0; i < starCount; i++) {
          const radius = 200 + Math.random() * 900;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(Math.random() * 2 - 1);
          positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
          positions[i * 3 + 2] = radius * Math.cos(phi);

          const color = new THREE.Color();
          if (Math.random() < 0.85) color.set("#dfe9ff");
          else color.set(layer % 2 === 0 ? "#05A3FD" : "#187CF4");
          colors[i * 3] = color.r;
          colors[i * 3 + 1] = color.g;
          colors[i * 3 + 2] = color.b;
        }

        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
          size: layer === 0 ? 1.5 : 1.0,
          vertexColors: true,
          transparent: true,
          opacity: 0.85 - layer * 0.15,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const stars = new THREE.Points(geometry, material);
        refs.scene.add(stars);
        refs.stars.push(stars);
      }
    };

    const createNebula = () => {
      if (!refs.scene) return;
      const geometry = new THREE.PlaneGeometry(5000, 2600, 60, 60);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          color1: { value: new THREE.Color("#187CF4") },
          color2: { value: new THREE.Color("#05A3FD") },
          opacity: { value: 0.22 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying float vElevation;
          uniform float time;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float elevation = sin(pos.x * 0.004 + time * 0.3) * cos(pos.y * 0.006 + time * 0.2) * 16.0;
            pos.z += elevation;
            vElevation = elevation;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 color1;
          uniform vec3 color2;
          uniform float opacity;
          uniform float time;
          varying vec2 vUv;
          varying float vElevation;
          void main() {
            float mixFactor = sin(vUv.x * 9.0 + time * 0.5) * cos(vUv.y * 7.0 + time * 0.4);
            vec3 color = mix(color1, color2, mixFactor * 0.5 + 0.5);
            float alpha = opacity * (1.0 - length(vUv - 0.5) * 1.7);
            alpha *= 1.0 + vElevation * 0.008;
            gl_FragColor = vec4(color, alpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      refs.nebula = new THREE.Mesh(geometry, material);
      refs.nebula.position.z = -950;
      refs.scene.add(refs.nebula);
    };

    createStarField();
    createNebula();

    // Render first frame synchronously, then reveal the canvas on the next paint.
    refs.composer?.render();
    const revealFrame = requestAnimationFrame(() => {
      setSceneReady(true);
    });

    const animate = () => {
      const local = threeRefs.current;
      local.animationId = requestAnimationFrame(animate);
      const t = Date.now() * 0.001;

      local.stars.forEach((starField, i) => {
        starField.rotation.y += 0.00008 * (1 + i * 0.2);
        starField.rotation.x += 0.00003;
      });

      if (local.nebula) {
        const mat = local.nebula.material as THREE.ShaderMaterial;
        mat.uniforms.time.value = t;
      }

      if (local.camera) {
        local.camera.position.x += (local.targetCameraX - local.camera.position.x) * 0.04;
        local.camera.position.y += (local.targetCameraY - local.camera.position.y) * 0.04;
        local.camera.position.z += (local.targetCameraZ - local.camera.position.z) * 0.04;
        local.camera.lookAt(0, 10, -520);
      }

      local.composer?.render();
    };
    animate();

    const onResize = () => {
      const local = threeRefs.current;
      if (!local.camera || !local.renderer || !local.composer) return;
      local.camera.aspect = window.innerWidth / window.innerHeight;
      local.camera.updateProjectionMatrix();
      local.renderer.setSize(window.innerWidth, window.innerHeight);
      local.composer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", onResize);

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const local = threeRefs.current;
        local.targetCameraY = 20 + p * 35;
        local.targetCameraZ = 260 - p * 180;
      },
    });

    return () => {
      cancelAnimationFrame(revealFrame);
      st.kill();
      window.removeEventListener("resize", onResize);
      if (refs.animationId) cancelAnimationFrame(refs.animationId);
      refs.stars.forEach((starField) => {
        starField.geometry.dispose();
        (starField.material as THREE.Material).dispose();
      });
      refs.nebula?.geometry.dispose();
      (refs.nebula?.material as THREE.Material | undefined)?.dispose();
      refs.composer?.dispose();
      refs.renderer?.dispose();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] overflow-hidden"
      style={{ backgroundColor: "#000000" }}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-0 transition-opacity duration-700 ${sceneReady ? "opacity-0" : "opacity-100"}`}
        style={{
          backgroundImage: [
            "radial-gradient(1.2px 1.2px at 23px 42px, rgba(223,233,255,0.7), transparent)",
            "radial-gradient(0.8px 0.8px at 87px 121px, rgba(223,233,255,0.55), transparent)",
            "radial-gradient(1px 1px at 156px 67px, rgba(223,233,255,0.55), transparent)",
            "radial-gradient(0.7px 0.7px at 42px 178px, rgba(223,233,255,0.45), transparent)",
            "radial-gradient(1px 1px at 134px 23px, rgba(24,124,244,0.75), transparent)",
            "radial-gradient(0.8px 0.8px at 178px 145px, rgba(223,233,255,0.5), transparent)",
            "radial-gradient(0.9px 0.9px at 67px 98px, rgba(223,233,255,0.55), transparent)",
            "radial-gradient(1.1px 1.1px at 112px 12px, rgba(5,163,253,0.65), transparent)",
            "radial-gradient(0.6px 0.6px at 8px 134px, rgba(223,233,255,0.4), transparent)",
            "radial-gradient(0.8px 0.8px at 190px 87px, rgba(223,233,255,0.5), transparent)",
            "radial-gradient(ellipse at 42% 38%, rgba(24,124,244,0.18) 0%, transparent 55%)",
            "radial-gradient(ellipse at 68% 56%, rgba(5,163,253,0.14) 0%, transparent 50%)",
            "linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.75))",
          ].join(", "),
          backgroundSize: "220px 220px, 220px 220px, 220px 220px, 220px 220px, 220px 220px, 220px 220px, 220px 220px, 220px 220px, 220px 220px, 220px 220px, 100% 100%, 100% 100%, 100% 100%",
          animation: "hero-space-drift 18s linear infinite, hero-nebula-breathe 9s ease-in-out infinite",
        }}
      />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 z-0 h-full w-full transition-opacity duration-700 ${sceneReady ? "opacity-100" : "opacity-0"}`}
      />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_right,rgba(0,0,0,.82),transparent_32%,transparent_68%,rgba(0,0,0,.82)),linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,.92))]" />

      <div className="relative z-10 mx-auto grid min-h-[92vh] w-full max-w-7xl items-center gap-10 px-4 pt-24 pb-20 sm:gap-12 sm:px-6 sm:pt-28 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
        <div className="text-left">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/70 px-4 py-2 font-poppins backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#187CF4] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#187CF4]" />
            </span>
            <span className="text-xs leading-snug text-[#9ca3af]">48-Hour Build Sprint · March 2026</span>
          </div>

          <h1 className="mb-6 max-w-4xl font-poppins text-4xl leading-[1.08] font-semibold tracking-[-0.04em] text-foreground md:text-6xl lg:text-7xl">
            Build Real MCP Integrations.
            <br />
            <span className="text-[#05A3FD]">Ship Them in 48 Hours.</span>
          </h1>

          <p className="mb-8 max-w-2xl font-poppins text-sm text-[#9ca3af] md:text-base">
            Build, test, and deploy production-ready MCP services using NitroStack.
            This is for developers who want to ship working systems, not demos.
          </p>

          <div className="mb-10 flex flex-col gap-3 text-xs text-foreground/70 font-poppins sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <span className="flex items-center gap-1.5">
              <Rocket className="size-3.5 text-[#187CF4]" /> Deploy in minutes
            </span>
            <span className="hidden h-3 w-px bg-white/25 sm:block" />
            <span className="flex items-center gap-1.5">
              <Shield className="size-3.5 text-[#187CF4]" /> Production-ready judging
            </span>
            <span className="hidden h-3 w-px bg-white/25 sm:block" />
            <span className="flex items-center gap-1.5">
              <Globe className="size-3.5 text-[#187CF4]" /> Real-world integrations
            </span>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row">
            <a
              href={registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 cursor-pointer items-center justify-center rounded-lg bg-white px-10 font-poppins text-lg font-semibold text-black shadow-xl shadow-white/10 transition-all hover:bg-[#187CF4] hover:text-foreground active:scale-95"
            >
              Apply for Register
              <ArrowRight className="ml-2 size-4" />
            </a>
            <a
              href={docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 cursor-pointer items-center justify-center rounded-lg border border-border px-10 font-poppins text-lg font-medium text-foreground transition-all hover:border-[#187CF4] hover:bg-[#187CF4] hover:text-foreground"
            >
              Early Access
            </a>
          </div>
        </div>

        <div id="prizes" className="w-full lg:justify-self-end">
          <ShineBorder
            borderWidth={1.5}
            duration={12}
            color={["rgba(24,124,244,0)", "#187CF4", "#05A3FD", "rgba(24,124,244,0)"]}
            className="overflow-hidden rounded-[28px] border border-border bg-background/45 p-0 shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
          >
            <div className="relative w-full rounded-[28px] border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6">
              <div className="mb-5">
                <div className="flex flex-nowrap items-center justify-between gap-3">
                  <p className="truncate font-poppins text-xs uppercase tracking-[0.22em] text-[#05A3FD]">
                    Prizes & Recognition
                  </p>
                  <div className="shrink-0 whitespace-nowrap rounded-full border border-[#187CF4]/25 bg-[#187CF4]/10 px-3 py-1 text-xs font-medium text-foreground/80">
                    Ship real
                  </div>
                </div>
                <div>
                  <h3 className="mt-2 font-poppins text-2xl font-semibold text-foreground">
                    Rewarding execution
                  </h3>
                </div>
              </div>

              <Timeline events={prizeEvents} className="max-w-none" />

              <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
                {prizeStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border bg-white/[0.03] px-3 py-4 text-center"
                  >
                    <div className="font-poppins text-lg font-semibold text-foreground md:text-xl">
                      {stat.value}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-foreground/50">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ShineBorder>
        </div>
      </div>
    </section>
  );
}
