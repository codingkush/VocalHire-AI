"use client";
import React, { useRef, useEffect } from "react";

export default function GalaxyBg({ className = "", isDark = false }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let particles = [];
    let dpr = Math.max(1, window.devicePixelRatio || 1);

    function rand(min, max) {
      return Math.random() * (max - min) + min;
    }

    function hexToRgba(hex, alpha) {
      const h = hex.replace('#', '');
      const bigint = parseInt(h, 16);
      const r = (bigint >> 16) & 255;
      const g = (bigint >> 8) & 255;
      const b = bigint & 255;
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    const lightPalette = ["#ff6a00", "#ff416c", "#7f00ff"];
    const darkPalette = ["#ff9f40", "#ff66cc", "#b266ff"];

    function createParticle(palette, alphaMin, alphaMax) {
      const color = palette[Math.floor(Math.random() * palette.length)];
      const radius = rand(1.5, 3);
      const angle = rand(0, Math.PI * 2);
      const speed = rand(0.2, 0.6);
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      const x = rand(radius, Math.max(radius + 1, width - radius));
      const y = rand(radius, Math.max(radius + 1, height - radius));
      const alpha = rand(alphaMin, alphaMax);
      return { x, y, vx, vy, radius, color, alpha };
    }

    function targetCountForSize(dark) {
      const area = Math.max(1, width * height);
      // desktop ~60-80, medium ~40-60, small ~25-30
      if (width <= 600) return Math.round(rand(25, 30));
      if (width <= 1200) return Math.round(rand(40, 60));
      const base = Math.round(rand(60, 80));
      return dark ? Math.round(base * 0.8) : base;
    }

    function getViewportSize() {
      const vv = window.visualViewport;
      const w = Math.max(
        window.innerWidth || 0,
        document.documentElement.clientWidth || 0,
        document.body?.clientWidth || 0,
        vv ? Math.round(vv.width) : 0
      );
      const h = Math.max(
        window.innerHeight || 0,
        document.documentElement.clientHeight || 0,
        document.body?.clientHeight || 0,
        vv ? Math.round(vv.height) : 0
      );
      return { w, h };
    }

    function resizeAndPreserve() {
      const { w: newWidth, h: newHeight } = getViewportSize();
      const newW = Math.round(newWidth) || window.innerWidth;
      const newH = Math.round(newHeight) || window.innerHeight;
      if (newWidth === 0 || newHeight === 0) return;

  const prevW = width || newW;
  const prevH = height || newH;

      const scaleX = prevW > 0 ? newWidth / prevW : 1;
      const scaleY = prevH > 0 ? newHeight / prevH : 1;

  width = newW;
  height = newH;
      dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // scale existing particle positions to preserve layout
      particles.forEach((p) => {
        p.x = p.x * scaleX;
        p.y = p.y * scaleY;
      });

      // adjust count without resetting all particles
      const palette = isDark ? darkPalette : lightPalette;
      const alphaMin = isDark ? 0.9 : 0.6;
      const alphaMax = 1.0;
      const target = targetCountForSize(isDark);
      if (particles.length < target) {
        const toAdd = target - particles.length;
        for (let i = 0; i < toAdd; i++) particles.push(createParticle(palette, alphaMin, alphaMax));
      } else if (particles.length > target) {
        particles.splice(target);
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin((p.x + p.y) * 0.0007) * 0.02;
        p.y += p.vy + Math.cos((p.x + p.y) * 0.0007) * 0.015;

        // bounce softly
        if (p.x - p.radius <= 0) {
          p.x = p.radius + 0.5;
          p.vx = Math.abs(p.vx) * 0.9;
        } else if (p.x + p.radius >= width) {
          p.x = width - p.radius - 0.5;
          p.vx = -Math.abs(p.vx) * 0.9;
        }
        if (p.y - p.radius <= 0) {
          p.y = p.radius + 0.5;
          p.vy = Math.abs(p.vy) * 0.9;
        } else if (p.y + p.radius >= height) {
          p.y = height - p.radius - 0.5;
          p.vy = -Math.abs(p.vy) * 0.9;
        }

        // crisp circle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(p.color, p.alpha);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    function loop() {
      draw();
      rafRef.current = requestAnimationFrame(loop);
    }

    // initial sizing and particle creation
    resizeAndPreserve();

    const ro = new ResizeObserver(() => {
      resizeAndPreserve();
    });
    // observe body size and fall back to documentElement
    try {
      if (document.body) ro.observe(document.body);
      else ro.observe(document.documentElement);
    } catch (e) {
      // ignore
    }
    window.addEventListener('resize', resizeAndPreserve);
    // visualViewport exists on many mobile browsers - listen for its resize too
    if (window.visualViewport && window.visualViewport.addEventListener) {
      window.visualViewport.addEventListener('resize', resizeAndPreserve);
    }

    // set initial palette/alpha for existing particles
    (function initPalette() {
      const palette = isDark ? darkPalette : lightPalette;
      const alphaMin = isDark ? 0.9 : 0.6;
      const alphaMax = 1.0;
      const target = targetCountForSize(isDark);
      particles = [];
      for (let i = 0; i < target; i++) particles.push(createParticle(palette, alphaMin, alphaMax));
    })();

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resizeAndPreserve);
      if (window.visualViewport && window.visualViewport.removeEventListener) {
        window.visualViewport.removeEventListener('resize', resizeAndPreserve);
      }
      if (ro && ro.disconnect) ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-full h-full z-0 pointer-events-none ${className}`}
      style={{ width: '100%', height: '100%', background: 'transparent', transition: 'opacity 300ms ease' }}
    />
  );
}
