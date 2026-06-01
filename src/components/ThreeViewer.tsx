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

  // Material and light refs for dynamic color updates without rebuilding the scene
  const metalMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const gemMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const pointLightRef = useRef<THREE.PointLight | null>(null);

  // Update colors dynamically when props change
  useEffect(() => {
    if (metalMaterialRef.current) {
      metalMaterialRef.current.color.set(metalColor);
    }
  }, [metalColor]);

  useEffect(() => {
    if (gemMaterialRef.current) {
      gemMaterialRef.current.color.set(stoneColor);
    }
    if (pointLightRef.current) {
      pointLightRef.current.color.set(stoneColor);
    }
  }, [stoneColor]);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    
    // --- SCENE SETUP ---
    const initialWidth = container.clientWidth || 500;
    const initialHeight = container.clientHeight || 450;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#faf9f6");

    // Camera
    const camera = new THREE.PerspectiveCamera(40, initialWidth / initialHeight, 0.1, 100);
    camera.position.set(0, 0, 5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(initialWidth, initialHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // --- LIGHTS ---
    const ambientLight = new THREE.AmbientLight("#ffffff", 0.6);
    scene.add(ambientLight);

    // Multiple directional lights to create sparkling reflections on different facets
    const dirLight1 = new THREE.DirectionalLight("#ffffff", 2.2);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight("#ffffff", 1.5);
    dirLight2.position.set(-5, 3, -5);
    scene.add(dirLight2);

    const dirLight3 = new THREE.DirectionalLight("#ffffff", 1.0);
    dirLight3.position.set(0, -3, 3);
    scene.add(dirLight3);

    const pointLight = new THREE.PointLight(stoneColor, 3, 10);
    pointLight.position.set(0, 1.2, 0.5);
    scene.add(pointLight);
    pointLightRef.current = pointLight;

    // --- MATERIALS ---
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(metalColor),
      metalness: 0.9,
      roughness: 0.12,
    });
    metalMaterialRef.current = metalMaterial;

    const gemMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(stoneColor),
      metalness: 0.1,
      roughness: 0.02,
      transparent: true,
      opacity: 0.85,
      transmission: 0.45,
      ior: 2.417,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      thickness: 1.0,
      flatShading: true, // Facets!
    });
    gemMaterialRef.current = gemMaterial;

    // --- GEOMETRIES (Procedural Luxury Jewelry) ---
    const jewelryGroup = new THREE.Group();

    if (modelType.toLowerCase() === "ring") {
      // Create Ring Band (Torus)
      const bandGeom = new THREE.TorusGeometry(0.8, 0.1, 16, 100);
      const band = new THREE.Mesh(bandGeom, metalMaterial);
      band.rotation.x = Math.PI / 2;
      jewelryGroup.add(band);

      // Create Gem Setting (4 Prongs)
      const prongGeom = new THREE.CylinderGeometry(0.025, 0.015, 0.3, 8);
      const angles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
      const radius = 0.22;
      angles.forEach((angle) => {
        const prong = new THREE.Mesh(prongGeom, metalMaterial);
        prong.position.set(Math.cos(angle) * radius, 0.9, Math.sin(angle) * radius);
        prong.rotation.z = -Math.cos(angle) * 0.2;
        prong.rotation.x = Math.sin(angle) * 0.2;
        jewelryGroup.add(prong);
      });

      // Base basket under the stone
      const basketGeom = new THREE.TorusGeometry(0.2, 0.025, 8, 32);
      const basket = new THREE.Mesh(basketGeom, metalMaterial);
      basket.rotation.x = Math.PI / 2;
      basket.position.set(0, 0.8, 0);
      jewelryGroup.add(basket);

      // Create Faceted Gem (Icosahedron detail 0 is perfect for facets)
      const gemGeom = new THREE.IcosahedronGeometry(0.28, 0);
      const gem = new THREE.Mesh(gemGeom, gemMaterial);
      gem.position.set(0, 1.0, 0);
      jewelryGroup.add(gem);
    } 
    else if (modelType.toLowerCase() === "necklace") {
      // Create Necklace Chain Loop
      const chainGeom = new THREE.TorusGeometry(1.2, 0.03, 16, 100);
      const chain = new THREE.Mesh(chainGeom, metalMaterial);
      chain.scale.set(1.0, 1.3, 0.25);
      chain.position.set(0, 0.4, 0);
      jewelryGroup.add(chain);

      // Pendant Bail / Loop
      const loopGeom = new THREE.TorusGeometry(0.08, 0.02, 8, 24);
      const loop = new THREE.Mesh(loopGeom, metalMaterial);
      loop.position.set(0, -0.9, 0);
      loop.rotation.y = Math.PI / 2;
      jewelryGroup.add(loop);

      // Pendant Connector
      const connGeom = new THREE.CylinderGeometry(0.02, 0.02, 0.15, 8);
      const conn = new THREE.Mesh(connGeom, metalMaterial);
      conn.position.set(0, -1.0, 0);
      jewelryGroup.add(conn);

      // Large Faceted Gem Pendant (scaled Icosahedron)
      const pendantGeom = new THREE.IcosahedronGeometry(0.32, 0);
      const pendant = new THREE.Mesh(pendantGeom, gemMaterial);
      pendant.position.set(0, -1.25, 0);
      pendant.scale.set(1.0, 1.4, 0.8);
      jewelryGroup.add(pendant);

      // Metal bezel frame wrapping the pendant back
      const frameGeom = new THREE.IcosahedronGeometry(0.33, 0);
      const frameMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color(metalColor),
        metalness: 0.9,
        roughness: 0.12,
        wireframe: true, // creates a decorative cage/setting look
      });
      const frame = new THREE.Mesh(frameGeom, frameMaterial);
      frame.position.set(0, -1.25, 0);
      frame.scale.set(1.02, 1.42, 0.82);
      jewelryGroup.add(frame);
    } 
    else {
      // Earrings (Hoops with drop gems)
      const hoopAngles = [-0.7, 0.7]; // Left and Right Hoop positions
      
      hoopAngles.forEach((xPos) => {
        // Hoop earring ring
        const hoopGeom = new THREE.TorusGeometry(0.4, 0.04, 16, 64);
        const hoop = new THREE.Mesh(hoopGeom, metalMaterial);
        hoop.position.set(xPos, 0.1, 0);
        hoop.rotation.y = Math.PI / 2;
        jewelryGroup.add(hoop);

        // Small droplet connector
        const connGeom = new THREE.CylinderGeometry(0.015, 0.015, 0.1, 8);
        const conn = new THREE.Mesh(connGeom, metalMaterial);
        conn.position.set(xPos, -0.35, 0);
        jewelryGroup.add(conn);

        // Elegant drop faceted gemstone
        const dropGeom = new THREE.IcosahedronGeometry(0.18, 0);
        const drop = new THREE.Mesh(dropGeom, gemMaterial);
        drop.position.set(xPos, -0.55, 0);
        drop.scale.set(0.8, 1.4, 0.8);
        jewelryGroup.add(drop);
      });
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
        jewelryGroup.rotation.y += 0.005;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // --- RESIZE OBSERVER (BULLETPROOF SIZING) ---
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width: w, height: h } = entries[0].contentRect;
      const actualWidth = w || initialWidth;
      const actualHeight = h || initialHeight;
      camera.aspect = actualWidth / actualHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(actualWidth, actualHeight);
    });

    resizeObserver.observe(container);

    // --- CLEANUP ---
    return () => {
      resizeObserver.disconnect();
      dom.removeEventListener("mousedown", handleMouseDown);
      dom.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      dom.removeEventListener("touchstart", handleTouchStart);
      dom.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (container && container.contains(dom)) {
        container.removeChild(dom);
      }
    };
  }, [modelType]);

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
