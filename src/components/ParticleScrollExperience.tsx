
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ParticleScrollExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = canvasRef.current;

    if (!section || !container) return;

    // ---------------- SCENE ----------------

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#030303");
    scene.fog = new THREE.FogExp2("#030303", 0.012);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      250
    );

    const isMobile = window.innerWidth < 768;

    camera.position.set(
      isMobile ? 2.5 : 5,
      isMobile ? 1.5 : 2.5,
      isMobile ? 42 : 34
    );

    // ---------------- RENDERER ----------------

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    container.appendChild(renderer.domElement);

    // ---------------- LIGHTING ----------------

    scene.add(new THREE.AmbientLight("#ffffff", 0.5));

    const mainLight = new THREE.PointLight("#ffad50", 55, 55);
    mainLight.position.set(0, 5, 8);
    scene.add(mainLight);

    const leftLight = new THREE.PointLight("#a66a32", 25, 40);
    leftLight.position.set(-15, 2, 3);
    scene.add(leftLight);

    const rightLight = new THREE.PointLight("#a66a32", 20, 40);
    rightLight.position.set(15, 0, 2);
    scene.add(rightLight);

    // ---------------- MATERIALS ----------------

    const buildingMaterial = new THREE.MeshStandardMaterial({
      color: "#10100f",
      roughness: 0.82,
      metalness: 0.45,
    });

    const structureMaterial = new THREE.MeshStandardMaterial({
      color: "#30271d",
      roughness: 0.65,
      metalness: 0.7,
    });

    // ---------------- MAIN BUILDING ----------------

    const mainBuilding = new THREE.Mesh(
      new THREE.BoxGeometry(22, 16, 2.5),
      buildingMaterial
    );

    mainBuilding.position.set(0, 0, -1.25);
    scene.add(mainBuilding);

    // Add architectural side edges and roof details.

    const leftEdge = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 16, 2.7),
      structureMaterial
    );

    leftEdge.position.set(-10.9, 0, -1.2);
    scene.add(leftEdge);

    const rightEdge = leftEdge.clone();
    rightEdge.position.x = 10.9;
    scene.add(rightEdge);

    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(22.2, 0.2, 2.8),
      structureMaterial
    );

    roof.position.set(0, 8, -1.2);
    scene.add(roof);

    // ---------------- MAIN BUILDING WINDOWS ----------------

    const windowGeometry = new THREE.BoxGeometry(
      0.27,
      0.17,
      0.09
    );

    const windowMaterial = new THREE.MeshStandardMaterial({
      color: "#ffbd65",
      emissive: "#ff9d36",
      emissiveIntensity: 2.1,
      roughness: 0.4,
    });

    const columns = 44;
    const rows = 29;

    const windows = new THREE.InstancedMesh(
      windowGeometry,
      windowMaterial,
      columns * rows
    );

    const dummy = new THREE.Object3D();
    const windowColor = new THREE.Color();

    let index = 0;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const x = -10.1 + col * 0.465;
        const y = -6.75 + row * 0.47;

        dummy.position.set(x, y, 0.09);

        // Slightly vary window dimensions.
        const widthScale = 0.8 + Math.random() * 0.35;
        const heightScale = 0.8 + Math.random() * 0.3;

        dummy.scale.set(widthScale, heightScale, 1);
        dummy.updateMatrix();

        windows.setMatrixAt(index, dummy.matrix);

        // Keep some windows dark to create a realistic pattern.
        const brightness = Math.random();

        if (brightness > 0.35) {
          windowColor.setHSL(
            0.085 + Math.random() * 0.035,
            0.7,
            0.35 + Math.random() * 0.3
          );
        } else {
          windowColor.set("#21180e");
        }

        windows.setColorAt(index, windowColor);
        index++;
      }
    }

    windows.instanceMatrix.needsUpdate = true;

    if (windows.instanceColor) {
      windows.instanceColor.needsUpdate = true;
    }

    scene.add(windows);

    // ---------------- FACADE STRUCTURE ----------------

    // Horizontal architectural floor divisions.
    for (let i = 0; i <= 8; i++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(22, 0.055, 0.12),
        structureMaterial
      );

      line.position.set(0, -7.5 + i * 1.88, 0.16);
      scene.add(line);
    }

    // Vertical architectural divisions.
    for (let i = 0; i <= 11; i++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 16, 0.12),
        structureMaterial
      );

      line.position.set(-10 + i * 2, 0, 0.16);
      scene.add(line);
    }

    // ---------------- SIDE BUILDINGS ----------------

    function createSideBuilding(
      x: number,
      width: number,
      height: number,
      depth: number,
      z: number
    ) {
      const building = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        buildingMaterial
      );

      building.position.set(x, -0.5, z);
      scene.add(building);

      const sideColumns = Math.max(3, Math.floor(width / 0.48));
      const sideRows = Math.max(3, Math.floor(height / 0.5));

      const sideWindowGeometry = new THREE.BoxGeometry(
        0.22,
        0.15,
        0.07
      );

      const sideWindowMaterial = new THREE.MeshStandardMaterial({
        color: "#d58b3c",
        emissive: "#b56b25",
        emissiveIntensity: 1.1,
      });

      const sideWindows = new THREE.InstancedMesh(
        sideWindowGeometry,
        sideWindowMaterial,
        sideColumns * sideRows
      );

      const sideDummy = new THREE.Object3D();
      const sideColor = new THREE.Color();

      let sideIndex = 0;

      for (let row = 0; row < sideRows; row++) {
        for (let col = 0; col < sideColumns; col++) {
          sideDummy.position.set(
            x - width / 2 + 0.28 + col * 0.48,
            -0.5 - height / 2 + 0.3 + row * 0.5,
            z + depth / 2 + 0.05
          );

          sideDummy.updateMatrix();
          sideWindows.setMatrixAt(sideIndex, sideDummy.matrix);

          sideColor.set(
            Math.random() > 0.55 ? "#c48642" : "#21180e"
          );

          sideWindows.setColorAt(sideIndex, sideColor);
          sideIndex++;
        }
      }

      sideWindows.instanceMatrix.needsUpdate = true;

      if (sideWindows.instanceColor) {
        sideWindows.instanceColor.needsUpdate = true;
      }

      scene.add(sideWindows);

      // Side building roof.
      const top = new THREE.Mesh(
        new THREE.BoxGeometry(width + 0.15, 0.15, depth + 0.15),
        structureMaterial
      );

      top.position.set(x, height / 2 - 0.5, z);
      scene.add(top);
    }

    createSideBuilding(-15, 7, 19, 4, -5);
    createSideBuilding(15, 7, 21, 4, -6);

    // Distant towers add depth to the city.
    createSideBuilding(-23, 6, 15, 4, -13);
    createSideBuilding(23, 6, 17, 4, -14);

    // ---------------- FLOATING PARTICLES ----------------

    const particleCount = 2200;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 42;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 27;
      positions[i * 3 + 2] = Math.random() * 13 + 1;
    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: "#d99b4d",
      size: 0.055,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const particles = new THREE.Points(
      particleGeometry,
      particleMaterial
    );

    scene.add(particles);

    // ---------------- CAMERA TARGET ----------------

    const cameraTarget = new THREE.Vector3(0, 0, 0);

    // ---------------- RENDER LOOP ----------------

    let animationFrame = 0;

    const animate = () => {
      animationFrame = requestAnimationFrame(animate);

      // Keep the camera aimed at the building during movement.
      camera.lookAt(cameraTarget);

      particles.rotation.y += 0.00006;
      particles.rotation.x += 0.00002;

      renderer.render(scene, camera);
    };

    animate();

    // ---------------- SCROLL ANIMATION ----------------

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cameraAnimation: gsap.core.Tween | undefined;

    if (reducedMotion) {
      camera.position.set(0, 0, 14);
    } else {
      cameraAnimation = gsap.to(camera.position, {
        x: 0.25,
        y: 0.1,
        z: 3.8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2800",
          scrub: 1.3,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }

    // ---------------- RESPONSIVE RESIZE ----------------

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    // ---------------- CLEANUP ----------------

    return () => {
      window.removeEventListener("resize", handleResize);

      cameraAnimation?.scrollTrigger?.kill();
      cameraAnimation?.kill();

      cancelAnimationFrame(animationFrame);

      ScrollTrigger.refresh();

      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Points
        ) {
          object.geometry.dispose();

          const material = object.material;

          if (Array.isArray(material)) {
            material.forEach((item) => item.dispose());
          } else {
            material.dispose();
          }
        }
      });

      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="particle-scroll-section"
    >
      <div
        ref={canvasRef}
        className="particle-canvas"
        aria-label="Three-dimensional illuminated architectural city"
      />

      <div className="particle-overlay">
        <p className="particle-eyebrow">FIRST META INFRA</p>

        <h2>
          BUILDING
          <br />
          THE FUTURE
        </h2>

        <p className="particle-scroll-hint">
          SCROLL TO EXPLORE
        </p>
      </div>
    </section>
  );
}
