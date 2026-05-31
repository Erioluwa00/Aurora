import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import styles from "./ThreeViewer.module.css";
import { RotateCw } from "lucide-react";

interface ThreeViewerProps {
  modelType?: string; // 'ring' | 'necklace' | 'earring'
  metalColor?: string; // Hex color string
  stoneColor?: string; // Hex color string
}

export const ThreeViewer: React.FC<ThreeViewerProps> = ({
  modelType = "ring",
  metalColor = "#D4AF37", // Gold
  stoneColor = "#E0F7FA", // Diamond
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mountRef.current) return;

    // --- SCENE SETUP ---
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 450;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#faf9f6");

    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);

    // --- LIGHTS ---
    const ambientLight = new THREE.AmbientLight("#ffffff", 0.5);
    scene.add(ambientLight);

    // Directional sparkle lights
    const dirLight1 = new THREE.DirectionalLight("#ffffff", 2);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight("#ffffff", 1.5);
    dirLight2.position.set(-5, 3, -5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(stoneColor, 3, 10);
    pointLight.position.set(0, 1.2, 0.5);
    scene.add(pointLight);

    // --- MATERIALS ---
    // Shiny Luxury Gold/Platinum Material
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(metalColor),
      metalness: 0.95,
      roughness: 0.08,
      envMapIntensity: 2.0,
    });

    // Sparkly Gem Material
    const gemMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(stoneColor),
      metalness: 0.1,
      roughness: 0.02,
      transparent: true,
      opacity: 0.9,
      transmission: 0.9, // high refraction/light transmission
      ior: 2.417, // Diamond Index of Refraction
      clearcoat: 1.0,
      clearcoatRoughness: 0.01,
      thickness: 0.5,
    });

    // --- GEOMETRIES (Procedural Jewelry) ---
    const jewelryGroup = new THREE.Group();

    if (modelType.toLowerCase() === "ring") {
      // Create Ring Band
      const bandGeom = new THREE.TorusGeometry(0.8, 0.12, 32, 100);
      const band = new THREE.Mesh(bandGeom, metalMaterial);
      band.rotation.x = Math.PI / 2;
      jewelryGroup.add(band);

      // Create Gem Setting (Prongs)
      const settingGeom = new THREE.CylinderGeometry(0.18, 0.1, 0.25, 8);
      const setting = new THREE.Mesh(settingGeom, metalMaterial);
      setting.position.set(0, 0.88, 0);
      jewelryGroup.add(setting);

      // Create Diamond (Octahedron for gemstone facet look)
      const gemGeom = new THREE.OctahedronGeometry(0.28, 1);
      const gem = new THREE.Mesh(gemGeom, gemMaterial);
      gem.position.set(0, 1.02, 0);
      jewelryGroup.add(gem);
    } 
    else if (modelType.toLowerCase() === "necklace") {
      // Create Necklace Chain Loop (thin oval ring)
      const chainGeom = new THREE.TorusGeometry(1.2, 0.04, 16, 100);
      const chain = new THREE.Mesh(chainGeom, metalMaterial);
      chain.scale.set(1.0, 1.4, 0.3);
      chain.position.set(0, 0.4, 0);
      jewelryGroup.add(chain);

      // Pendant Hanger
      const loopGeom = new THREE.TorusGeometry(0.08, 0.02, 8, 24);
      const loop = new THREE.Mesh(loopGeom, metalMaterial);
      loop.position.set(0, -1.02, 0);
      jewelryGroup.add(loop);

      // Large Emerald-cut Gem pendant
      const pendantGeom = new THREE.OctahedronGeometry(0.32, 0);
      const pendant = new THREE.Mesh(pendantGeom, gemMaterial);
      pendant.position.set(0, -1.25, 0);
      pendant.scale.set(1, 1.4, 0.8);
      jewelryGroup.add(pendant);
    } 
    else {
      // Earrings (Hoops with drop gems)
      // Left Hoop
      const hoopLGeom = new THREE.TorusGeometry(0.5, 0.06, 16, 64);
      const hoopL = new THREE.Mesh(hoopLGeom, metalMaterial);
      hoopL.position.set(-0.7, 0, 0);
      jewelryGroup.add(hoopL);

      // Right Hoop
      const hoopRGeom = new THREE.TorusGeometry(0.5, 0.06, 16, 64);
      const hoopR = new THREE.Mesh(hoopRGeom, metalMaterial);
      hoopR.position.set(0.7, 0, 0);
      jewelryGroup.add(hoopR);

      // Left Droplet
      const dropLGeom = new THREE.ConeGeometry(0.18, 0.4, 6);
      const dropL = new THREE.Mesh(dropLGeom, gemMaterial);
      dropL.rotation.x = Math.PI;
      dropL.position.set(-0.7, -0.65, 0);
      jewelryGroup.add(dropL);

      // Right Droplet
      const dropRGeom = new THREE.ConeGeometry(0.18, 0.4, 6);
      const dropR = new THREE.Mesh(dropRGeom, gemMaterial);
      dropR.rotation.x = Math.PI;
      dropR.position.set(0.7, -0.65, 0);
      jewelryGroup.add(dropR);
    }

    scene.add(jewelryGroup);
    setLoading(false);

    // --- INTERACTION (DRAG ROTATE) ---
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y,
      };

      jewelryGroup.rotation.y += deltaMove.x * 0.007;
      jewelryGroup.rotation.x += deltaMove.y * 0.007;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Touch support
    const handleTouchStart = (e: TouchEvent) => {
      isDragging = true;
      if (e.touches.length > 0) {
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length === 0) return;

      const deltaMove = {
        x: e.touches[0].clientX - previousMousePosition.x,
        y: e.touches[0].clientY - previousMousePosition.y,
      };

      jewelryGroup.rotation.y += deltaMove.x * 0.01;
      jewelryGroup.rotation.x += deltaMove.y * 0.01;

      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", handleMouseDown);
    dom.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    dom.addEventListener("touchstart", handleTouchStart);
    dom.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleMouseUp);

    // --- ANIMATION LOOP ---
    let animationFrameId: number;

    const animate = () => {
      // Auto rotate slowly if not dragging
      if (!isDragging) {
        jewelryGroup.rotation.y += 0.004;
      }

      // Sync point light color with gem color
      pointLight.color.set(stoneColor);

      // Sync material colors dynamically
      metalMaterial.color.set(metalColor);
      gemMaterial.color.set(stoneColor);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight || 450;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // --- CLEANUP ---
    return () => {
      window.removeEventListener("resize", handleResize);
      dom.removeEventListener("mousedown", handleMouseDown);
      dom.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      dom.removeEventListener("touchstart", handleTouchStart);
      dom.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (mountRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        mountRef.current.removeChild(dom);
      }
    };
  }, [modelType, metalColor, stoneColor]);

  return (
    <div className={styles.canvasContainer}>
      {loading && (
        <div className={styles.loader}>
          <div className={styles.spinner} />
          <p>FORGING 3D VIEWER...</p>
        </div>
      )}
      <div ref={mountRef} className={styles.canvas} />
      <div className={styles.overlay}>
        <RotateCw size={14} className={styles.icon} />
        <span>DRAG TO ROTATE 360°</span>
      </div>
    </div>
  );
};
