'use client';

import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  swing: number;
  swingSpeed: number;
  swingOffset: number;
}

export default function CherryBlossom() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const petals: Petal[] = [];

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function createPetal(): Petal {
      return {
        x: Math.random() * canvas!.width,
        y: -20,
        size: Math.random() * 6 + 4,
        speedY: Math.random() * 1.2 + 0.6,
        speedX: Math.random() * 0.6 - 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.04,
        opacity: Math.random() * 0.5 + 0.3,
        swing: Math.random() * 60 + 20,
        swingSpeed: Math.random() * 0.02 + 0.008,
        swingOffset: Math.random() * Math.PI * 2,
      };
    }

    function drawPetal(p: Petal, t: number) {
      ctx!.save();
      const swingX = Math.sin(t * p.swingSpeed + p.swingOffset) * p.swing * 0.015;
      ctx!.translate(p.x + swingX * 10, p.y);
      ctx!.rotate(p.rotation);
      ctx!.globalAlpha = p.opacity;

      // 꽃잎 모양
      ctx!.beginPath();
      ctx!.scale(p.size, p.size * 0.7);
      ctx!.moveTo(0, -1);
      ctx!.bezierCurveTo(0.8, -0.8, 1, 0, 0, 1);
      ctx!.bezierCurveTo(-1, 0, -0.8, -0.8, 0, -1);
      ctx!.closePath();

      // 그라디언트
      const g = ctx!.createRadialGradient(0, -0.2, 0, 0, 0, 1);
      g.addColorStop(0, 'rgba(255, 220, 230, 1)');
      g.addColorStop(0.5, 'rgba(255, 183, 210, 0.9)');
      g.addColorStop(1, 'rgba(230, 100, 160, 0.6)');
      ctx!.fillStyle = g;
      ctx!.fill();

      // 미세한 테두리
      ctx!.strokeStyle = 'rgba(255,150,190,0.3)';
      ctx!.lineWidth = 0.05;
      ctx!.stroke();

      ctx!.restore();
    }

    let t = 0;
    let frame = 0;

    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      t++;
      frame++;

      // 꽃잎 생성 (일정 간격)
      if (frame % 12 === 0 && petals.length < 60) {
        petals.push(createPetal());
      }

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(t * p.swingSpeed + p.swingOffset) * 0.4;
        p.rotation += p.rotationSpeed;

        drawPetal(p, t);

        if (p.y > canvas!.height + 30) {
          petals.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
    />
  );
}
