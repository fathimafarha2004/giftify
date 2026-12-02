import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';

export default function ThreeDPreview({
  type = 'mug',
  colorHex = '#FFFBF7',
  design = 'classic',
  quote = 'You Make Every Day Brighter',
  uploadedImage = null,
}) {
  const mountRef = useRef(null);
  const rotationRef = useRef({ x: 0.18, y: 0.35 });
  const zoomRef = useRef(1);
  const autoRotateRef = useRef(true);

  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    zoomRef.current = zoomLevel;
  }, [zoomLevel]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#fdf5ef');

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 5.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    } catch {
      return undefined;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff6f0, 1.35);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfce9ee, 0.65);
    fillLight.position.set(-5, 2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.55);
    rimLight.position.set(0, 4, -5);
    scene.add(rimLight);

    // Root Group for Drag Rotation
    const root = new THREE.Group();
    scene.add(root);

    // Soft Floor Disc
    const floorGeo = new THREE.CircleGeometry(2.1, 48);
    const floorMat = new THREE.MeshBasicMaterial({ color: 0xf3e2da, transparent: true, opacity: 0.65 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.35;
    scene.add(floor);

    // Dynamic Canvas Texture Builder
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 1024;
    texCanvas.height = 512;
    const ctx = texCanvas.getContext('2d');

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const drawTexture = (imgEl) => {
      ctx.fillStyle = colorHex;
      ctx.fillRect(0, 0, texCanvas.width, texCanvas.height);

      // Design Accent Borders
      if (design === 'gold-rim') {
        ctx.fillStyle = '#C99A6B';
        ctx.fillRect(0, 0, texCanvas.width, 22);
        ctx.fillRect(0, texCanvas.height - 22, texCanvas.width, 22);
      } else if (design === 'heart-border') {
        ctx.strokeStyle = '#D94E6F';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, texCanvas.width - 48, texCanvas.height - 48);
      } else if (design === 'floral') {
        ctx.fillStyle = 'rgba(248, 180, 196, 0.25)';
        ctx.fillRect(0, 0, texCanvas.width, texCanvas.height);
        ctx.strokeStyle = '#BE3B5B';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, texCanvas.width - 36, texCanvas.height - 36);
      }

      if (type === 'mug') {
        // Photo on front-left side of wrap
        const photoX = 110;
        const photoY = 76;
        const photoSize = 310;
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(photoX - 10, photoY - 10, photoSize + 20, photoSize + 20);
        if (imgEl) {
          ctx.drawImage(imgEl, photoX, photoY, photoSize, photoSize);
        } else {
          ctx.fillStyle = '#FCE9EE';
          ctx.fillRect(photoX, photoY, photoSize, photoSize);
          ctx.fillStyle = '#9C2B48';
          ctx.font = 'bold 28px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Your Photo', photoX + photoSize / 2, photoY + photoSize / 2);
        }
        ctx.restore();

        // Quote on right side of wrap
        const isDark = colorHex.toLowerCase() === '#242022';
        ctx.fillStyle = isDark ? '#FFFBF7' : '#2C2023';
        ctx.font = 'italic 600 34px Georgia, serif';
        ctx.textAlign = 'center';

        const words = (quote || 'Giftify Custom Mug').split(' ');
        const lines = [];
        let current = '';
        words.forEach((w) => {
          const test = current ? `${current} ${w}` : w;
          if (ctx.measureText(test).width > 360) {
            lines.push(current);
            current = w;
          } else {
            current = test;
          }
        });
        if (current) lines.push(current);

        const startY = 230 - (lines.length * 42) / 2;
        lines.slice(0, 4).forEach((ln, idx) => {
          ctx.fillText(ln, 700, startY + idx * 44);
        });
      } else {
        // Frame photo texture (fills full front canvas)
        if (imgEl) {
          ctx.drawImage(imgEl, 0, 0, texCanvas.width, texCanvas.height);
        } else {
          ctx.fillStyle = '#FCE9EE';
          ctx.fillRect(0, 0, texCanvas.width, texCanvas.height);
          ctx.fillStyle = '#9C2B48';
          ctx.font = 'bold 42px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText('Upload Your Photo', texCanvas.width / 2, texCanvas.height / 2);
        }
      }

      texture.needsUpdate = true;
    };

    drawTexture(null);

    if (uploadedImage) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => drawTexture(img);
      img.src = uploadedImage;
    }

    if (type === 'mug') {
      const ceramicMat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.22,
        metalness: 0.05,
      });
      const solidColorMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex),
        roughness: 0.22,
        metalness: 0.05,
      });

      const bodyGeo = new THREE.CylinderGeometry(0.95, 0.92, 2.05, 48, 1, false);
      const bodyMesh = new THREE.Mesh(bodyGeo, [ceramicMat, solidColorMat, solidColorMat]);
      root.add(bodyMesh);

      // Inner dark coffee liquid
      const innerGeo = new THREE.CylinderGeometry(0.84, 0.84, 0.06, 40);
      const innerMat = new THREE.MeshStandardMaterial({ color: 0x3b2318, roughness: 0.15 });
      const inner = new THREE.Mesh(innerGeo, innerMat);
      inner.position.y = 0.98;
      root.add(inner);

      // Curved Mug Handle
      const handleGeo = new THREE.TorusGeometry(0.54, 0.11, 20, 40, Math.PI * 1.15);
      const handle = new THREE.Mesh(handleGeo, solidColorMat);
      handle.position.set(0.92, 0.0, 0);
      handle.rotation.z = -Math.PI * 0.57;
      root.add(handle);
    } else {
      // 3D Photo Frame
      const frameMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex),
        roughness: 0.35,
        metalness: 0.15,
      });

      const matBoardMat = new THREE.MeshStandardMaterial({ color: 0xfffbf7, roughness: 0.6 });
      const backPlate = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.75, 0.14), frameMat);
      root.add(backPlate);

      const matBoard = new THREE.Mesh(new THREE.BoxGeometry(1.98, 2.38, 0.16), matBoardMat);
      root.add(matBoard);

      // Outer Frame Rails
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.18, 0.22), frameMat);
      railTop.position.set(0, 1.29, 0.04);
      const railBottom = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.24, 0.22), frameMat);
      railBottom.position.set(0, -1.26, 0.04);
      const railLeft = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 0.22), frameMat);
      railLeft.position.set(-1.09, 0, 0.04);
      const railRight = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 0.22), frameMat);
      railRight.position.set(1.09, 0, 0.04);
      root.add(railTop, railBottom, railLeft, railRight);

      // Uploaded Photo Plane
      const photoMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.25 });
      const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 1.85), photoMat);
      photoPlane.position.set(0, 0.08, 0.09);
      root.add(photoPlane);

      // Engraved Quote Plaque at Bottom
      const plaqueCanvas = document.createElement('canvas');
      plaqueCanvas.width = 512;
      plaqueCanvas.height = 96;
      const pCtx = plaqueCanvas.getContext('2d');
      pCtx.fillStyle = '#fff9f2';
      pCtx.fillRect(0, 0, 512, 96);
      pCtx.fillStyle = '#2C2023';
      pCtx.font = 'italic 600 26px Georgia, serif';
      pCtx.textAlign = 'center';
      pCtx.fillText((quote || 'Forever & Always').slice(0, 34), 256, 56);
      const plaqueTex = new THREE.CanvasTexture(plaqueCanvas);
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.65, 0.26),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaqueMesh.position.set(0, -0.98, 0.09);
      root.add(plaqueMesh);

      // Easel Stand Behind Frame
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.5, 0.08), frameMat);
      stand.position.set(0, -0.4, -0.45);
      stand.rotation.x = 0.42;
      root.add(stand);
    }

    // Pointer Drag Rotation
    let dragging = false;
    let prev = { x: 0, y: 0 };

    const onDown = (e) => {
      dragging = true;
      autoRotateRef.current = false;
      setAutoRotate(false);
      prev = { x: e.clientX, y: e.clientY };
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      rotationRef.current.y += dx * 0.01;
      rotationRef.current.x = Math.max(-0.6, Math.min(0.7, rotationRef.current.x + dy * 0.008));
      prev = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (autoRotateRef.current) {
        rotationRef.current.y += 0.006;
      }
      root.rotation.y = rotationRef.current.y;
      root.rotation.x = rotationRef.current.x;
      camera.position.z = 5.2 / zoomRef.current;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [type, colorHex, design, quote, uploadedImage]);

  const setAngle = (x, y) => {
    setAutoRotate(false);
    autoRotateRef.current = false;
    rotationRef.current = { x, y };
  };

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl overflow-hidden border border-[#f0dfd9] bg-[#fdf5ef]">
        <div
          ref={mountRef}
          className="w-full h-[370px] cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D Product Preview"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-[#9c2b48] shadow-sm">
          Drag to rotate 360° • Interactive 3D
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Front', x: 0.12, y: 0 },
            { label: 'Side', x: 0.15, y: 1.45 },
            { label: 'Back / Quote', x: 0.12, y: 3.14 },
            { label: 'Reset', x: 0.18, y: 0.35 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setAngle(preset.x, preset.y)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#f0dfd9] hover:border-[#d94e6f] hover:text-[#d94e6f] transition"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
              autoRotate
                ? 'bg-[#d94e6f] text-white border-[#d94e6f]'
                : 'bg-white text-[#59474b] border-[#f0dfd9]'
            }`}
          >
            <RotateCw size={13} /> {autoRotate ? 'Auto-Spin On' : 'Auto-Spin Off'}
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
            className="p-1.5 rounded-full bg-white border border-[#f0dfd9] hover:border-[#d94e6f]"
            aria-label="Zoom out"
          >
            <ZoomOut size={15} />
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
            className="p-1.5 rounded-full bg-white border border-[#f0dfd9] hover:border-[#d94e6f]"
            aria-label="Zoom in"
          >
            <ZoomIn size={15} />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoomLevel(1);
              setAngle(0.18, 0.35);
            }}
            className="p-1.5 rounded-full bg-white border border-[#f0dfd9] hover:border-[#d94e6f]"
            aria-label="Reset view"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
