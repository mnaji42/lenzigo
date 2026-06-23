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
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 300;

    // Create scene
    const scene = new THREE.Scene();

    // Create camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 3.8);

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040, 1.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x7C8CFF, 1.5);
    dirLight2.position.set(-5, 3, -2);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x4FE3FF, 2.0, 8);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // Visor / Infinity Glasses Group
    const visorGroup = new THREE.Group();
    scene.add(visorGroup);

    // Left Ring Frame (Cyan Torus) - Overlapping for infinity effect
    const leftRingGeo = new THREE.TorusGeometry(0.38, 0.02, 16, 64);
    const leftRingMat = new THREE.MeshStandardMaterial({
      color: 0x4FE3FF,
      emissive: 0x4FE3FF,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9
    });
    const leftRing = new THREE.Mesh(leftRingGeo, leftRingMat);
    leftRing.position.set(-0.35, 0, 0.05);
    visorGroup.add(leftRing);

    // Right Ring Frame (Indigo Torus) - Overlapping for infinity effect
    const rightRingGeo = new THREE.TorusGeometry(0.38, 0.02, 16, 64);
    const rightRingMat = new THREE.MeshStandardMaterial({
      color: 0x7C8CFF,
      emissive: 0x7C8CFF,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9
    });
    const rightRing = new THREE.Mesh(rightRingGeo, rightRingMat);
    rightRing.position.set(0.35, 0, 0.05);
    visorGroup.add(rightRing);

    // Atmospheric orbit ring
    const orbitGeo = new THREE.TorusGeometry(1.5, 0.006, 8, 100);
    const orbitMat = new THREE.MeshBasicMaterial({ color: 0x4FE3FF, opacity: 0.12, transparent: true });
    const orbit = new THREE.Mesh(orbitGeo, orbitMat);
    orbit.rotation.x = Math.PI / 2;
    visorGroup.add(orbit);


    // FLOATING CONTEXTUAL OBJECTS (Scaled up & dynamically staggered)

    // 1. Coffee Cup Group (Left side, upper, closer depth Z = 0.6)
    const cupGroup = new THREE.Group();
    cupGroup.position.set(-1.4, 0.6, 0.6);
    cupGroup.scale.set(1.4, 1.4, 1.4);
    scene.add(cupGroup);

    const cupMat = new THREE.MeshStandardMaterial({
      color: 0x4FE3FF,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.75
    });
    const cupBodyGeo = new THREE.CylinderGeometry(0.15, 0.11, 0.22, 16);
    const cupBody = new THREE.Mesh(cupBodyGeo, cupMat);
    cupGroup.add(cupBody);

    const cupHandleGeo = new THREE.TorusGeometry(0.065, 0.016, 8, 16, Math.PI);
    const cupHandle = new THREE.Mesh(cupHandleGeo, cupMat);
    cupHandle.position.set(-0.13, 0, 0);
    cupHandle.rotation.z = Math.PI / 2;
    cupGroup.add(cupHandle);

    const steamGeo = new THREE.TorusGeometry(0.04, 0.006, 8, 16);
    const steamMat = new THREE.MeshBasicMaterial({ color: 0x4FE3FF, transparent: true, opacity: 0.35 });
    const steam = new THREE.Mesh(steamGeo, steamMat);
    steam.position.set(0, 0.15, 0);
    steam.rotation.x = Math.PI / 2;
    cupGroup.add(steam);


    // 2. Chat Bubble Group (Left side, lower, middle depth Z = 0.2)
    const chatGroup = new THREE.Group();
    chatGroup.position.set(-1.0, -0.5, 0.2);
    chatGroup.scale.set(1.4, 1.4, 1.4);
    scene.add(chatGroup);

    const chatMat = new THREE.MeshStandardMaterial({
      color: 0x4FE3FF,
      roughness: 0.3,
      transparent: true,
      opacity: 0.7
    });
    const bubbleGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const bubble = new THREE.Mesh(bubbleGeo, chatMat);
    bubble.scale.set(1.3, 1, 0.85);
    chatGroup.add(bubble);

    const tailGeo = new THREE.ConeGeometry(0.04, 0.08, 4);
    const tail = new THREE.Mesh(tailGeo, chatMat);
    tail.position.set(0.05, -0.09, 0);
    tail.rotation.z = -0.7;
    chatGroup.add(tail);


    // 3. Open Book Group (Right side, lower, closer depth Z = 0.7)
    const bookGroup = new THREE.Group();
    bookGroup.position.set(1.2, -0.45, 0.7);
    bookGroup.scale.set(1.4, 1.4, 1.4);
    bookGroup.rotation.set(0.35, -0.45, 0.15);
    scene.add(bookGroup);

    const bookCoverMat = new THREE.MeshStandardMaterial({ color: 0x12161D, roughness: 0.4 });
    const bookPageMat = new THREE.MeshStandardMaterial({
      color: 0x7C8CFF,
      roughness: 0.5,
      transparent: true,
      opacity: 0.8
    });

    const pageLeftGeo = new THREE.BoxGeometry(0.18, 0.22, 0.012);
    const pageLeft = new THREE.Mesh(pageLeftGeo, bookPageMat);
    pageLeft.position.set(-0.09, 0.01, 0);
    pageLeft.rotation.y = 0.25;
    bookGroup.add(pageLeft);

    const pageRight = new THREE.Mesh(pageLeftGeo, bookPageMat);
    pageRight.position.set(0.09, 0.01, 0);
    pageRight.rotation.y = -0.25;
    bookGroup.add(pageRight);

    const coverGeo = new THREE.BoxGeometry(0.38, 0.24, 0.008);
    const cover = new THREE.Mesh(coverGeo, bookCoverMat);
    cover.position.set(0, -0.01, 0);
    bookGroup.add(cover);


    // 4. Signpost Group (Right side, upper, further depth Z = -0.25)
    const signGroup = new THREE.Group();
    signGroup.position.set(1.45, 0.45, -0.25);
    signGroup.scale.set(1.4, 1.4, 1.4);
    signGroup.rotation.set(0.12, -0.5, 0.08);
    scene.add(signGroup);

    const signMat = new THREE.MeshStandardMaterial({
      color: 0x7C8CFF,
      roughness: 0.2,
      transparent: true,
      opacity: 0.75
    });
    const postMat = new THREE.MeshStandardMaterial({ color: 0x1A2230, metalness: 0.8, roughness: 0.2 });

    const poleGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.28, 8);
    const pole = new THREE.Mesh(poleGeo, postMat);
    pole.position.set(0, -0.05, 0);
    signGroup.add(pole);

    const boardGeo = new THREE.BoxGeometry(0.24, 0.1, 0.015);
    const board = new THREE.Mesh(boardGeo, signMat);
    board.position.set(0, 0.1, 0);
    signGroup.add(board);


    // Helper to generate 2D canvas text sprites representing HUD tags
    function createHudLabelTexture(text: string, color: string) {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, 512, 128);

        // Semi-transparent pill capsule background
        ctx.fillStyle = "rgba(11, 13, 18, 0.85)";
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;

        const x = 56;
        const y = 32;
        const w = 400;
        const h = 64;
        const r = 32;

        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Label text overlay
        ctx.font = "bold 26px sans-serif";
        ctx.fillStyle = "#F3F6FB";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Glow effect
        ctx.shadowColor = color;
        ctx.shadowBlur = 6;
        ctx.fillText(text, 256, 64);
      }
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    }

    // Connect Labels to Scene (aligned with new coordinates)
    const labelsData = [
      { text: "el café [coffee]", targetPos: new THREE.Vector3(-1.4, 0.95, 0.6), color: "#4FE3FF", floatSpeed: 0.8 },
      { text: "hola [hello]", targetPos: new THREE.Vector3(-1.0, -0.15, 0.2), color: "#4FE3FF", floatSpeed: 0.6 },
      { text: "el libro [book]", targetPos: new THREE.Vector3(1.2, 0.05, 0.7), color: "#7C8CFF", floatSpeed: 0.7 },
      { text: "la calle [street]", targetPos: new THREE.Vector3(1.45, 0.85, -0.25), color: "#7C8CFF", floatSpeed: 0.9 }
    ];

    const labelSprites: { sprite: THREE.Sprite; initialPos: THREE.Vector3; floatSpeed: number }[] = [];

    labelsData.forEach((label) => {
      const texture = createHudLabelTexture(label.text, label.color);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite = new THREE.Sprite(material);
      sprite.scale.set(1.7, 0.42, 1); // Scaled up for readability
      sprite.position.copy(label.targetPos);
      scene.add(sprite);

      labelSprites.push({
        sprite,
        initialPos: label.targetPos,
        floatSpeed: label.floatSpeed
      });
    });


    // ACTIVE LASER DOT HUD BEAMS (pointing to staggered coordinates)
    const paths = [
      { start: new THREE.Vector3(-0.35, 0, 0.05), end: new THREE.Vector3(-1.4, 0.6, 0.6), color: 0x4FE3FF },
      { start: new THREE.Vector3(-0.35, 0, 0.05), end: new THREE.Vector3(-1.0, -0.5, 0.2), color: 0x4FE3FF },
      { start: new THREE.Vector3(0.35, 0, 0.05), end: new THREE.Vector3(1.2, -0.45, 0.7), color: 0x7C8CFF },
      { start: new THREE.Vector3(0.35, 0, 0.05), end: new THREE.Vector3(1.45, 0.45, -0.25), color: 0x7C8CFF }
    ];

    const pathDots: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; offset: number }[] = [];
    const dotsPerPath = 6;

    paths.forEach((p) => {
      const dotGeo = new THREE.SphereGeometry(0.009, 8, 8);
      const dotMat = new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.5 });

      for (let i = 0; i < dotsPerPath; i++) {
        const mesh = new THREE.Mesh(dotGeo, dotMat);
        scene.add(mesh);
        pathDots.push({
          mesh,
          start: p.start,
          end: p.end,
          offset: i / dotsPerPath
        });
      }
    });


    // AMBIENT BACKGROUND WORDS
    const backgroundWords = [
      { text: "Bonjour", x: -2.3, y: 1.1, z: -0.8, color: "#4FE3FF" },
      { text: "こんにちは", x: -2.2, y: -0.9, z: -0.8, color: "#7C8CFF" },
      { text: "Hola", x: 2.2, y: -0.9, z: -0.8, color: "#4FE3FF" },
      { text: "Ciao", x: 2.3, y: 1.1, z: -0.8, color: "#7C8CFF" }
    ];

    const bgWordSprites: { sprite: THREE.Sprite; initialY: number; speed: number; offset: number }[] = [];

    function createBgTextTexture(text: string, color: string) {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "rgba(0, 0, 0, 0)";
        ctx.fillRect(0, 0, 256, 64);
        ctx.font = "italic 32px sans-serif";
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, 128, 32);
      }
      return new THREE.CanvasTexture(canvas);
    }

    backgroundWords.forEach((wd, index) => {
      const texture = createBgTextTexture(wd.text, wd.color);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0.35 });
      const sprite = new THREE.Sprite(material);
      sprite.scale.set(1.0, 0.25, 1);
      sprite.position.set(wd.x, wd.y, wd.z);
      scene.add(sprite);

      bgWordSprites.push({
        sprite,
        initialY: wd.y,
        speed: 0.7 + (index * 0.15) % 0.4,
        offset: index * 1.5
      });
    });


    // Mouse Rig controller
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = event.clientX - rect.left;
      const clientY = event.clientY - rect.top;
      mouse.targetX = ((clientX / width) * 2 - 1) * 0.8;
      mouse.targetY = -((clientY / height) * 2 - 1) * 0.8 + 0.2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = (performance.now() - startTime) / 1000;

      // Float and slowly spin infinity glasses group
      const floatOffset = Math.sin(elapsedTime * 0.7) * 0.1;
      visorGroup.position.y = floatOffset;
      visorGroup.rotation.y = elapsedTime * 0.08;
      leftRing.rotation.x = Math.sin(elapsedTime * 0.5) * 0.15;
      rightRing.rotation.z = Math.cos(elapsedTime * 0.5) * 0.15;

      // Float objects (organic, staggered offsets)
      cupGroup.position.y = 0.6 + Math.sin(elapsedTime * 0.8) * 0.05;
      cupGroup.rotation.y = elapsedTime * 0.2;
      cupGroup.rotation.x = Math.sin(elapsedTime * 0.4) * 0.04;

      chatGroup.position.y = -0.5 + Math.sin(elapsedTime * 0.6) * 0.05;
      chatGroup.rotation.y = elapsedTime * 0.15;
      chatGroup.rotation.z = Math.sin(elapsedTime * 0.3) * 0.04;

      bookGroup.position.y = -0.45 + Math.sin(elapsedTime * 0.7) * 0.05;
      bookGroup.rotation.y = -0.45 + Math.sin(elapsedTime * 0.3) * 0.08;

      signGroup.position.y = 0.45 + Math.sin(elapsedTime * 0.9) * 0.05;
      signGroup.rotation.y = elapsedTime * 0.18;

      // Float HUD Labels matching objects
      labelSprites.forEach((item) => {
        item.sprite.position.y = item.initialPos.y + Math.sin(elapsedTime * item.floatSpeed) * 0.05;
      });

      // Float Ambient Words
      bgWordSprites.forEach((item) => {
        item.sprite.position.y = item.initialY + Math.sin(elapsedTime * item.speed + item.offset) * 0.08;
      });

      // Update marching laser dots
      pathDots.forEach((dot) => {
        const factor = (elapsedTime * 0.3 + dot.offset) % 1.0;

        // Current source position (lenses) adjusted by glasses floating translation
        const currentStart = dot.start.clone();
        currentStart.applyMatrix4(visorGroup.matrixWorld);

        // Current target position (objects) adjusted by object floating translations
        const currentEnd = dot.end.clone();
        if (dot.end.x < 0) {
          if (dot.end.y > 0) {
            currentEnd.y = 0.6 + Math.sin(elapsedTime * 0.8) * 0.05;
          } else {
            currentEnd.y = -0.5 + Math.sin(elapsedTime * 0.6) * 0.05;
          }
        } else {
          if (dot.end.y < 0) {
            currentEnd.y = -0.45 + Math.sin(elapsedTime * 0.7) * 0.05;
          } else {
            currentEnd.y = 0.45 + Math.sin(elapsedTime * 0.9) * 0.05;
          }
        }

        dot.mesh.position.copy(currentStart).lerp(currentEnd, factor);
      });

      // Lerp camera movement following cursor
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      camera.position.x = mouse.x;
      camera.position.y = mouse.y;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Resize Observer for dynamic size tracking
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 border border-white/10 rounded-2xl bg-card-dark/40 text-center relative overflow-hidden">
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
    <div ref={containerRef} className="w-full aspect-[2/1]" />
  );
}
