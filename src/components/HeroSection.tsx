"use client";
import { useEffect, useRef } from "react";
import { HeroUploadCard } from "./HeroUploadCard";
import { withBasePath } from "@/lib/site-paths";

export function HeroSection() {
  const mountRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: import("three").WebGLRenderer | null = null;
    let camera: import("three").PerspectiveCamera | null = null;
    let scene: import("three").Scene | null = null;
    let lon = 0, lat = 0;
    let pointerDown = false;
    let lastX = 0, lastY = 0;
    let velX = 0, velY = 0;
    let running = true;

    const isMobile = () => window.innerWidth < 700;

    import("three").then((THREE) => {
      // Setup
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        isMobile() ? 88 : 72,
        mount.clientWidth / mount.clientHeight,
        0.1,
        200
      );

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      renderer.domElement.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;";
      mount.appendChild(renderer.domElement);

      // Sphere
      const geo = new THREE.SphereGeometry(50, 96, 48);
      geo.scale(-1, 1, 1);
      const tex = new THREE.TextureLoader().load(
        withBasePath("/media/hero-360.jpg"),
      );
      tex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshBasicMaterial({ map: tex });
      scene.add(new THREE.Mesh(geo, mat));

      // Pointer drag
      const onDown = (e: PointerEvent) => {
        pointerDown = true;
        lastX = e.clientX;
        lastY = e.clientY;
        velX = velY = 0;
        renderer!.domElement.setPointerCapture(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        if (!pointerDown) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velX = dx * 0.18;
        velY = dy * 0.18;
        lon -= dx * 0.18;
        lat += dy * 0.12;
        lat = Math.max(-75, Math.min(75, lat));
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onUp = () => { pointerDown = false; };

      renderer.domElement.addEventListener("pointerdown", onDown);
      renderer.domElement.addEventListener("pointermove", onMove);
      renderer.domElement.addEventListener("pointerup", onUp);
      renderer.domElement.addEventListener("pointercancel", onUp);

      // Resize
      const onResize = () => {
        if (!camera || !renderer || !mount) return;
        camera.fov = isMobile() ? 88 : 72;
        camera.aspect = mount.clientWidth / mount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mount.clientWidth, mount.clientHeight);
      };
      window.addEventListener("resize", onResize);

      // IntersectionObserver to pause when off-screen
      const io = new IntersectionObserver(
        ([entry]) => { running = entry.isIntersecting; },
        { threshold: 0 }
      );
      io.observe(mount);

      // RAF loop
      const tick = () => {
        rafRef.current = requestAnimationFrame(tick);
        if (!running || !camera || !renderer || !scene) return;

        if (!pointerDown) {
          lon += 0.025;
          velX *= 0.94;
          velY *= 0.94;
          lon -= velX * 0.5;
          lat += velY * 0.5;
          lat = Math.max(-75, Math.min(75, lat));
        }

        const phi = THREE.MathUtils.degToRad(90 - lat);
        const theta = THREE.MathUtils.degToRad(lon);
        camera.lookAt(
          Math.sin(phi) * Math.cos(theta),
          Math.cos(phi),
          Math.sin(phi) * Math.sin(theta)
        );
        renderer.render(scene, camera);
      };
      tick();

      return () => {
        window.removeEventListener("resize", onResize);
        io.disconnect();
      };
    });

    return () => {
      cancelAnimationFrame(rafRef.current);
      renderer?.dispose();
      if (renderer?.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="relative h-screen min-h-[560px] overflow-hidden bg-black">
      {/* WebGL mount */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* Gradient overlays */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.0) 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* Content */}
      <div className="site-frame relative flex h-full flex-col justify-end pb-10 pt-[68px]">
        <div className="max-w-[680px]">
          <h1
            className="font-heading mb-4 font-semibold leading-[0.98] text-white"
            style={{ fontSize: "clamp(42px, 6.4vw, 96px)" }}
          >
            Floor plan in.
            <br />
            Furnished home out.
          </h1>
          <p className="mb-8 max-w-[480px] text-base leading-relaxed text-white/60">
            Forma reads your plan, designs every room and lets you walk through
            it with real light.
          </p>
          <HeroUploadCard />
        </div>
      </div>
    </section>
  );
}
