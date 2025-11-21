'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function LiquidEtherBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create gradient-colored liquid blob
    const geometry = new THREE.IcosahedronGeometry(2, 20);

    // Custom shader material for liquid effect
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color('#AE0059') }, // Brand dark pink
        color2: { value: new THREE.Color('#D84B7F') }, // Brand light pink
        color3: { value: new THREE.Color('#E66B8F') }, // Even lighter pink
      },
      vertexShader: `
        uniform float time;
        varying vec2 vUv;
        varying vec3 vPosition;
        varying vec3 vNormal;

        void main() {
          vUv = uv;
          vPosition = position;
          vNormal = normal;

          // Create flowing wave effect
          vec3 pos = position;
          float wave = sin(pos.x * 2.0 + time) * 0.1 +
                      cos(pos.y * 2.0 + time * 0.8) * 0.1 +
                      sin(pos.z * 2.0 + time * 0.6) * 0.1;

          pos += normal * wave;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        uniform vec3 color3;
        varying vec2 vUv;
        varying vec3 vPosition;
        varying vec3 vNormal;

        void main() {
          // Create gradient based on position
          float mixValue = (sin(vPosition.x + time * 0.5) +
                           cos(vPosition.y + time * 0.3) +
                           sin(vPosition.z + time * 0.4)) / 3.0;

          vec3 color = mix(
            mix(color1, color2, vUv.y),
            color3,
            mixValue * 0.3 + 0.5
          );

          // Add some transparency based on normal
          float alpha = 0.7 + dot(vNormal, vec3(0.0, 0.0, 1.0)) * 0.3;

          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Add subtle ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Add point light for highlights
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(2, 3, 4);
    scene.add(pointLight);

    let animationFrameId: number;
    let time = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      time += 0.01;

      // Update shader time
      material.uniforms.time.value = time;

      // Slow rotation
      mesh.rotation.x = time * 0.1;
      mesh.rotation.y = time * 0.15;
      mesh.rotation.z = time * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.6 }}
    />
  );
}
