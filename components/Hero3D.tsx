"use client";

import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";

export default function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    // Check WebGL support
    const canvasTest = document.createElement("canvas");
    const gl = canvasTest.getContext("webgl") || canvasTest.getContext("experimental-webgl");
    if (!gl) {
      setHasWebGL(false);
      return;
    }

    const container = containerRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    // Create scene
    const scene = new THREE.Scene();

    // Create camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 4.2);

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040, 1.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x7C8CFF, 1.0);
    dirLight2.position.set(-5, 3, -2);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x4FE3FF, 3, 8);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // Visor Group
    const visorGroup = new THREE.Group();
    scene.add(visorGroup);

    // Center glowing core (AI lens engine)
    const coreGeo = new THREE.SphereGeometry(0.3, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x4FE3FF });
    const core = new THREE.Mesh(coreGeo, coreMat);
    visorGroup.add(core);

    // Main glass visor plate
    const glassGeo = new THREE.BoxGeometry(2.0, 0.7, 0.08);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x12161D,
      roughness: 0.1,
      transmission: 0.9,
      thickness: 0.4,
      transparent: true,
      opacity: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const glass = new THREE.Mesh(glassGeo, glassMat);
    visorGroup.add(glass);

    // Left Ring Frame (Cyan)
    const leftRingGeo = new THREE.TorusGeometry(0.38, 0.02, 16, 64);
    const leftRingMat = new THREE.MeshStandardMaterial({
      color: 0x4FE3FF,
      emissive: 0x4FE3FF,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9
    });
    const leftRing = new THREE.Mesh(leftRingGeo, leftRingMat);
    leftRing.position.set(-0.5, 0, 0.05);
    visorGroup.add(leftRing);

    // Right Ring Frame (Indigo)
    const rightRingGeo = new THREE.TorusGeometry(0.38, 0.02, 16, 64);
    const rightRingMat = new THREE.MeshStandardMaterial({
      color: 0x7C8CFF,
      emissive: 0x7C8CFF,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9
    });
    const rightRing = new THREE.Mesh(rightRingGeo, rightRingMat);
    rightRing.position.set(0.5, 0, 0.05);
    visorGroup.add(rightRing);

    // Connecting Bridge
    const bridgeGeo = new THREE.BoxGeometry(0.25, 0.06, 0.04);
    const bridgeMat = new THREE.MeshStandardMaterial({ color: 0xA3ADBA, metalness: 0.8, roughness: 0.2 });
    const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
    bridge.position.set(0, 0.03, 0.05);
    visorGroup.add(bridge);

    // Atmospheric orbit ring
    const orbitGeo = new THREE.TorusGeometry(1.5, 0.006, 8, 100);
    const orbitMat = new THREE.MeshBasicMaterial({ color: 0x4FE3FF, opacity: 0.12, transparent: true });
    const orbit = new THREE.Mesh(orbitGeo, orbitMat);
    orbit.rotation.x = Math.PI / 2;
    visorGroup.add(orbit);

    // Floating Words details
    const wordsData = [
      { text: "Bonjour", x: -1.6, y: 0.8, z: 0.4, color: "#4FE3FF" },
      { text: "Ciao", x: 1.5, y: 0.9, z: 0.2, color: "#7C8CFF" },
      { text: "こんにちは", x: -1.3, y: -0.7, z: 0.3, color: "#7C8CFF" },
      { text: "Hola", x: 1.6, y: -0.6, z: 0.5, color: "#4FE3FF" },
      { text: "Android XR", x: 0.0, y: 1.2, z: -0.3, color: "#F3F6FB" },
      { text: "Aura", x: 0.0, y: -1.1, z: -0.2, color: "#4FE3FF" },
    ];

    const sprites: { sprite: THREE.Sprite; initialY: number; speed: number; offset: number }[] = [];

    // Helper to generate 2D canvas text sprites to keep fonts crisp and local
    function createTextTexture(text: string, color: string) {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "rgba(0, 0, 0, 0)";
        ctx.fillRect(0, 0, 512, 128);
        ctx.font = "bold 44px sans-serif";
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        // Subtle glow effect
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;
        ctx.fillText(text, 256, 64);
      }
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    }

    wordsData.forEach((wd, index) => {
      const texture = createTextTexture(wd.text, wd.color);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite = new THREE.Sprite(material);
      sprite.scale.set(1.4, 0.35, 1);
      sprite.position.set(wd.x, wd.y, wd.z);
      scene.add(sprite);

      sprites.push({
        sprite,
        initialY: wd.y,
        speed: 0.8 + (index * 0.15) % 0.5,
        offset: index * 1.2
      });

      // Anchor point geometry
      const pointGeo = new THREE.SphereGeometry(0.015, 8, 8);
      const pointMat = new THREE.MeshBasicMaterial({ color: wd.color, opacity: 0.4, transparent: true });
      const pt = new THREE.Mesh(pointGeo, pointMat);
      pt.position.set(0, -0.15, 0);
      sprite.add(pt);
    });

    // Mouse control logic (Camera rotation Rig)
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = event.clientX - rect.left;
      const clientY = event.clientY - rect.top;
      mouse.targetX = ((clientX / width) * 2 - 1) * 1.2;
      mouse.targetY = -((clientY / height) * 2 - 1) * 1.2 + 0.4;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation Loop using requestAnimationFrame and performance.now()
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = (performance.now() - startTime) / 1000;

      // Float and slowly spin visor object
      visorGroup.position.y = Math.sin(elapsedTime * 0.7) * 0.1;
      visorGroup.rotation.y = elapsedTime * 0.08;
      leftRing.rotation.x = Math.sin(elapsedTime * 0.5) * 0.15;
      rightRing.rotation.z = Math.cos(elapsedTime * 0.5) * 0.15;

      // Float floating words
      sprites.forEach((item) => {
        item.sprite.position.y = item.initialY + Math.sin(elapsedTime * item.speed + item.offset) * 0.1;
      });

      // Lerp camera movement following cursor
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      camera.position.x = mouse.x;
      camera.position.y = mouse.y;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!hasWebGL) {
    // Beautiful schematic blueprint fallback
    return (
      <div className="w-full h-full min-h-[350px] flex flex-col items-center justify-center p-6 border border-white/10 rounded-2xl bg-card-dark/40 text-center relative overflow-hidden">
        {/* Decorative blueprint grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(79,227,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(79,227,255,0.03)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
        
        {/* Stylized geometric lens outlines */}
        <div className="relative z-10 w-44 h-20 rounded-full border border-dashed border-accent-cyan/35 flex items-center justify-between px-6 mb-4">
          <div className="w-10 h-10 rounded-full border border-accent-cyan/50 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-accent-cyan/40" />
          </div>
          <div className="w-6 h-[2px] bg-accent-cyan/35" />
          <div className="w-10 h-10 rounded-full border border-accent-indigo/50 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-accent-indigo/40" />
          </div>
        </div>

        <h4 className="relative z-10 text-sm font-semibold text-text-primary mb-1">
          Lenzigo Visor Schematic
        </h4>
        <p className="relative z-10 text-xs text-text-secondary max-w-xs leading-normal">
          Designed for lightweight heads-up glasses. WebGL rendering is disabled or unavailable.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full min-h-[350px] md:min-h-[450px]" />
  );
}
