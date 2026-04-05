import { useEffect, useRef } from "react";

const GradientMeshBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;
    let mouse = { x: 0.5, y: 0.5 };

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };

    const draw = () => {
      time += 0.003;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Dark navy base
      ctx.fillStyle = "#060e1a";
      ctx.fillRect(0, 0, w, h);

      // Flowing gradient orbs
      const orbs = [
        {
          x: w * (0.3 + 0.15 * Math.sin(time * 0.7 + mouse.x)),
          y: h * (0.4 + 0.1 * Math.cos(time * 0.5)),
          r: w * 0.4,
          color: "rgba(30, 64, 120, 0.4)",
        },
        {
          x: w * (0.7 + 0.1 * Math.cos(time * 0.6 + mouse.y)),
          y: h * (0.3 + 0.15 * Math.sin(time * 0.8)),
          r: w * 0.35,
          color: "rgba(59, 130, 246, 0.12)",
        },
        {
          x: w * (0.5 + 0.2 * Math.sin(time * 0.4)),
          y: h * (0.7 + 0.1 * Math.cos(time * 0.9)),
          r: w * 0.3,
          color: "rgba(20, 50, 100, 0.35)",
        },
        {
          x: w * (0.8 + 0.1 * Math.sin(time * 0.5)),
          y: h * (0.6 + 0.1 * Math.sin(time * 0.7)),
          r: w * 0.25,
          color: "rgba(59, 130, 246, 0.08)",
        },
      ];

      for (const orb of orbs) {
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      // Flowing lines / data streams
      ctx.strokeStyle = "rgba(59, 130, 246, 0.06)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        const yBase = h * (0.1 + i * 0.12);
        for (let x = 0; x <= w; x += 4) {
          const y =
            yBase +
            Math.sin(x * 0.003 + time * 2 + i * 0.8) * 30 +
            Math.cos(x * 0.005 + time * 1.5 + i) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Subtle grid dots
      const spacing = 60;
      for (let x = spacing; x < w; x += spacing) {
        for (let y = spacing; y < h; y += spacing) {
          const dx = mouse.x * w - x;
          const dy = mouse.y * h - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const proximity = Math.max(0, 1 - dist / 300);
          const alpha = 0.03 + proximity * 0.12;
          const size = 1 + proximity * 1.5;

          ctx.beginPath();
          ctx.fillStyle = `rgba(100, 160, 255, ${alpha})`;
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = (e.clientY - rect.top) / rect.height;
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", handleMouse);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "auto" }}
    />
  );
};

export default GradientMeshBackground;
