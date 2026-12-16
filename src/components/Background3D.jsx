import React, { useRef, useEffect } from 'react';

export function Background3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = null;
    let isRunning = false;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // 3D shape definitions (sorted once by z-depth since z is static)
    const shapes = [];
    const shapeCount = 35;

    for (let i = 0; i < shapeCount; i++) {
      shapes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 600 + 100,
        size: Math.random() * 30 + 10,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.3,
        speedRotX: (Math.random() - 0.5) * 0.015,
        speedRotY: (Math.random() - 0.5) * 0.02,
        speedRotZ: (Math.random() - 0.5) * 0.01,
        type: ['cube', 'triangle', 'diamond', 'ring'][Math.floor(Math.random() * 4)],
        hue: Math.random() * 60 + 190,
        opacity: Math.random() * 0.15 + 0.04,
      });
    }
    shapes.sort((a, b) => b.z - a.z);

    // Floating particles
    const particles = [];
    const particleCount = 60;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2.5 + 0.5,
        hue: Math.random() * 80 + 180,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    const MAX_DIST = 120;
    const MAX_DIST_SQ = MAX_DIST * MAX_DIST;

    function project3D(x, y, z) {
      const fov = 800;
      const scale = fov / (fov + z);
      return {
        x: canvas.width / 2 + (x - canvas.width / 2) * scale,
        y: canvas.height / 2 + (y - canvas.height / 2) * scale,
        scale,
      };
    }

    function drawCube(context, cx, cy, size, rotX, rotY, hue, opacity) {
      const vertices = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
      ];
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const projected = vertices.map(([x, y, z]) => {
        const nx = x * cosY - z * sinY;
        let nz = x * sinY + z * cosY;
        const ny = y * cosX - nz * sinX;
        nz = y * sinX + nz * cosX;
        return [cx + nx * size, cy + ny * size];
      });

      context.strokeStyle = `hsla(${hue}, 80%, 65%, ${opacity})`;
      context.lineWidth = 1;
      context.beginPath();
      edges.forEach(([a, b]) => {
        context.moveTo(projected[a][0], projected[a][1]);
        context.lineTo(projected[b][0], projected[b][1]);
      });
      context.stroke();
    }

    function drawTriangle(context, cx, cy, size, rot, hue, opacity) {
      context.save();
      context.translate(cx, cy);
      context.rotate(rot);
      context.strokeStyle = `hsla(${hue}, 80%, 65%, ${opacity})`;
      context.lineWidth = 1.2;
      context.beginPath();
      for (let i = 0; i < 3; i++) {
        const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
        const px = Math.cos(angle) * size;
        const py = Math.sin(angle) * size;
        if (i === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
      context.stroke();
      context.restore();
    }

    function drawDiamond(context, cx, cy, size, rot, hue, opacity) {
      context.save();
      context.translate(cx, cy);
      context.rotate(rot);
      context.strokeStyle = `hsla(${hue}, 80%, 65%, ${opacity})`;
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(0, -size);
      context.lineTo(size * 0.6, 0);
      context.lineTo(0, size);
      context.lineTo(-size * 0.6, 0);
      context.closePath();
      context.stroke();
      context.restore();
    }

    function drawRing(context, cx, cy, size, rot, hue, opacity) {
      context.strokeStyle = `hsla(${hue}, 70%, 60%, ${opacity})`;
      context.lineWidth = 1;
      context.save();
      context.translate(cx, cy);
      context.rotate(rot);
      context.beginPath();
      context.ellipse(0, 0, size, size * 0.4, 0, 0, Math.PI * 2);
      context.stroke();
      context.restore();
    }

    function drawConnections(context) {
      context.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const pi = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const pj = particles[j];
          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < MAX_DIST_SQ) {
            const alpha = (1 - distSq / MAX_DIST_SQ) * 0.08;
            context.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            context.beginPath();
            context.moveTo(pi.x, pi.y);
            context.lineTo(pj.x, pj.y);
            context.stroke();
          }
        }
      }
    }

    function animate() {
      if (!isRunning) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawConnections(ctx);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
        ctx.fill();
      });

      shapes.forEach((s) => {
        s.x += s.speedX;
        s.y += s.speedY;
        s.rotX += s.speedRotX;
        s.rotY += s.speedRotY;
        s.rotZ += s.speedRotZ;

        if (s.x < -50) s.x = canvas.width + 50;
        if (s.x > canvas.width + 50) s.x = -50;
        if (s.y < -50) s.y = canvas.height + 50;
        if (s.y > canvas.height + 50) s.y = -50;

        const proj = project3D(s.x, s.y, s.z);
        const drawSize = s.size * proj.scale;

        switch (s.type) {
          case 'cube':
            drawCube(ctx, proj.x, proj.y, drawSize, s.rotX, s.rotY, s.hue, s.opacity);
            break;
          case 'triangle':
            drawTriangle(ctx, proj.x, proj.y, drawSize, s.rotZ, s.hue, s.opacity);
            break;
          case 'diamond':
            drawDiamond(ctx, proj.x, proj.y, drawSize, s.rotY, s.hue, s.opacity);
            break;
          case 'ring':
            drawRing(ctx, proj.x, proj.y, drawSize, s.rotX, s.hue, s.opacity);
            break;
        }
      });

      animationId = requestAnimationFrame(animate);
    }

    const startAnimation = () => {
      if (isRunning || document.hidden || reducedMotionQuery.matches) return;
      isRunning = true;
      animationId = requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      isRunning = false;
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    const handleReducedMotionChange = (e) => {
      if (e.matches) {
        stopAnimation();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else {
        startAnimation();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    startAnimation();

    return () => {
      stopAnimation();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
