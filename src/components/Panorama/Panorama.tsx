
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { withBasePath } from "@/lib/site-paths";
import "./Panorama.css";

export default function Panorama() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    const scene = new THREE.Scene();

    const isMobile = () => window.matchMedia("(max-width: 768px)").matches;
    const pixelRatio = () =>
      Math.min(window.devicePixelRatio || 1, isMobile() ? 1.25 : 2);

    const camera = new THREE.PerspectiveCamera(
      75,
      width / height,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile(),
      alpha: false,
    });

    renderer.setPixelRatio(pixelRatio());
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const canvas = renderer.domElement;

    let panoramaMesh: THREE.Mesh<
      THREE.SphereGeometry,
      THREE.MeshBasicMaterial
    > | null = null;

    let panoramaTexture: THREE.Texture | null = null;
    let animationId = 0;
    let isVisible = false;
    let isDragging = false;
    let isDisposed = false;

    let yaw = 0;
    let pitch = 0;
    let previousX = 0;
    let previousY = 0;

    const dragSensitivity = 0.003;
    const getAutoRotateSpeed = () => (isMobile() ? 0.0015 : 0.0005);

    const updateCamera = () => {
      const x = 500 * Math.sin(yaw) * Math.cos(pitch);
      const y = 500 * Math.sin(pitch);
      const z = -500 * Math.cos(yaw) * Math.cos(pitch);

      camera.lookAt(x, y, z);
    };

    updateCamera();

    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible || document.hidden || !panoramaMesh) {
        animationId = 0;
        return;
      }

      animationId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (!isDragging) {
        yaw += getAutoRotateSpeed() * delta * 60;
        updateCamera();
      }

      renderer.render(scene, camera);
    };

    const startAnimation = () => {
      if (!animationId && isVisible && !document.hidden && panoramaMesh) {
        clock.start();
        animationId = requestAnimationFrame(animate);
      }
    };

    // Load the panorama image from the public folder.
    const textureLoader = new THREE.TextureLoader();
    const panoramaPath = withBasePath("/media/interior-360.webp");

    textureLoader.load(
      panoramaPath,
      
      (texture) => {
        if (isDisposed) {
          texture.dispose();
          return;
        }

        panoramaTexture = texture;
        const geometry = new THREE.SphereGeometry(500, 60, 40);
        const material = new THREE.MeshBasicMaterial({
          map: texture,
          side: THREE.BackSide,
        });

        panoramaMesh = new THREE.Mesh(geometry, material);
        scene.add(panoramaMesh);
        startAnimation();
      },
      undefined,
      (error: unknown) => {
        const reason =
          error instanceof Error ? error.message : "resource load failed";
        console.error(
          `Panorama failed to load from ${panoramaPath}: ${reason}`,
          error
        );
      }
    );

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      isDragging = true;
      previousX = event.clientX;
      previousY = event.clientY;

      container.classList.add("is-dragging");

      canvas.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isDragging) return;

      const movementX = event.clientX - previousX;
      const movementY = event.clientY - previousY;

      yaw -= movementX * dragSensitivity;
      pitch += movementY * dragSensitivity;

      pitch = THREE.MathUtils.clamp(
        pitch,
        -Math.PI / 2 + 0.05,
        Math.PI / 2 - 0.05
      );

      previousX = event.clientX;
      previousY = event.clientY;

      updateCamera();
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (!isDragging) return;

      isDragging = false;
      container.classList.remove("is-dragging");

      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);
    canvas.addEventListener("lostpointercapture", handlePointerUp);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;

      if (isVisible) {
        startAnimation();
      } else if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = 0;
      }
    });
    visibilityObserver.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden && animationId) {
        cancelAnimationFrame(animationId);
        animationId = 0;
      } else {
        startAnimation();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      if (!newWidth || !newHeight) return;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(pixelRatio());
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      isDisposed = true;

      cancelAnimationFrame(animationId);
      visibilityObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointercancel", handlePointerUp);
      canvas.removeEventListener("lostpointercapture", handlePointerUp);

      if (panoramaMesh) {
        panoramaMesh.geometry.dispose();
        panoramaMesh.material.dispose();
        scene.remove(panoramaMesh);
      }

      panoramaTexture?.dispose();

      renderer.dispose();

      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return <div ref={containerRef} className="panorama-container" />;
}
