import { useEffect, useRef } from 'react';

export default function FlowParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Use refs for values that change constantly to avoid React re-renders
  const stateRef = useRef({
    mouse: { x: -1000, y: -1000, active: false },
    scrollVelocity: 0,
    lastScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // alpha: false is a slight rendering optimization if the canvas has a solid background.
    // If you need it to be fully transparent over other items, change alpha back to true.
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number = 0;
    
    const dpr = window.devicePixelRatio || 1;
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };
    setCanvasSize();

    // --- Pre-rendered Glow Sprite (Optimization) ---
    const spriteSize = 64;
    const glowSprite = document.createElement('canvas');
    glowSprite.width = spriteSize;
    glowSprite.height = spriteSize;
    const spriteCtx = glowSprite.getContext('2d');
    if (spriteCtx) {
      const gradient = spriteCtx.createRadialGradient(
        spriteSize / 2, spriteSize / 2, 0, 
        spriteSize / 2, spriteSize / 2, spriteSize / 2
      );
      gradient.addColorStop(0, 'rgba(59, 130, 246, 1)');
      gradient.addColorStop(0.2, 'rgba(59, 130, 246, 0.8)');
      gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.3)');
      gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
      spriteCtx.fillStyle = gradient;
      spriteCtx.fillRect(0, 0, spriteSize, spriteSize);
    }

    // --- Original Wave Math (Preserves the beautiful bumps & depth) ---
    const calculateTargetY = (x: number, z: number, time: number, currentCenterY: number) => {
      // FIX: Use uniform time progression so layers don't mathematically drift apart
      const waveSpeed = time; 
      
      const wave1 = Math.sin(x * 0.004 + waveSpeed) * 80 * (0.5 + z * 0.5);
      const wave2 = Math.sin(x * 0.012 + z * 10) * 30; // The smaller chaotic bumps
      const wave3 = Math.cos(x * 0.008 + waveSpeed * 1.5) * 40;
      const layerOffset = (z - 0.5) * 150; // Z-depth spread
      
      return currentCenterY + layerOffset + wave1 + wave2 + wave3;
    };

    // --- Particle Setup ---
    // Adjust density based on screen size so mobile doesn't melt
    const particleCount = Math.min(Math.floor((width * height) / 3500), 400);
    
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      z: number;
      size: number;
      baseSpeed: number;
    }

    const particles: Particle[] = [];
    const initialCenterY = height * 0.5;

    for (let i = 0; i < particleCount; i++) {
      const z = Math.random();
      const x = Math.random() * width;
      // Spawn naturally on the exact current wave position
      const y = calculateTargetY(x, z, 0, initialCenterY);

      particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        z: z,
        size: 2 + z * 6, 
        baseSpeed: 0.5 + z * 2.5,
      });
    }

    // Sort by Z index ONCE so background particles are always drawn first (True 3D)
    particles.sort((a, b) => a.z - b.z);

    // --- Event Listeners ---
    const handleResize = () => setCanvasSize();
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      stateRef.current.mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    };
    
    const handleMouseLeave = () => {
      stateRef.current.mouse.active = false;
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = Math.abs(currentScrollY - stateRef.current.lastScrollY);
      
      // Add velocity, capped at 10 to prevent hyperspeed tearing
      stateRef.current.scrollVelocity = Math.min(stateRef.current.scrollVelocity + deltaY * 0.02, 10);
      stateRef.current.lastScrollY = currentScrollY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- Physics & Render Loop ---
    let elapsedTime = 0;
    let lastTimestamp = performance.now();

    const draw = (timestamp: number) => {
      // 1. Safe Time Calculation
      // Clamping delta to 50ms ensures physics never explode even if the browser freezes
      const delta = Math.min(timestamp - lastTimestamp, 50); 
      lastTimestamp = timestamp;
      
      // Target 60fps baseline for physics calculations
      const timeScale = delta / 16.666; 
      
      // 2. Scroll Velocity Decay
      // Friction applies to the scroll boost so it smooths out after scrolling stops
      stateRef.current.scrollVelocity *= 0.95; 

      // 3. Time Progression (Accelerates based on scroll speed)
      elapsedTime += delta * 0.0005 * (1 + stateRef.current.scrollVelocity * 0.5);
      
      const centerY = height * 0.5;

      ctx.clearRect(0, 0, width, height);

      // 4. Update & Draw Particles
      particles.forEach((p) => {
        // --- The Organic "Trailing" Physics ---
        const targetY = calculateTargetY(p.x, p.z, elapsedTime, centerY);
        p.vy += (targetY - p.y) * 0.02 * timeScale; // Spring force pulls them to the wave

        // --- Mouse Repulsion ---
        if (stateRef.current.mouse.active) {
          const dx = stateRef.current.mouse.x - p.x;
          const dy = stateRef.current.mouse.y - p.y;
          const distSq = dx * dx + dy * dy;
          const maxDistSq = 16900; // 130px radius

          if (distSq < maxDistSq && distSq > 0) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 130);
            p.vx -= (dx / dist) * force * 4 * timeScale;
            p.vy -= (dy / dist) * force * 4 * timeScale;
          }
        }

        // --- Stable Friction ---
        // Using Math.pow makes friction completely independent of framerate
        const frictionFactor = Math.pow(0.9, timeScale);
        p.vx *= frictionFactor;
        p.vy *= frictionFactor;

        // --- Position Update + Scroll Parallax ---
        // Foreground particles (higher Z) get a bigger speed boost from scrolling
        const scrollBoost = stateRef.current.scrollVelocity * (0.5 + p.z * 1.5);
        
        p.x += (p.baseSpeed + p.vx + scrollBoost) * timeScale;
        p.y += p.vy * timeScale;

        // --- Seamless Wrapping ---
        if (p.x > width + 100) {
          p.x = -100;
          p.vx = 0;
          p.vy = 0;
          // Instantly snap to the correct mathematical height to prevent visual glitching
          p.y = calculateTargetY(p.x, p.z, elapsedTime, centerY);
        } else if (p.x < -150 || p.y < -150 || p.y > height + 150) {
          p.x = -50;
          p.vx = 0;
          p.vy = 0;
          p.y = calculateTargetY(p.x, p.z, elapsedTime, centerY);
        }

        // --- Draw Particle ---
        const drawSize = p.size * 4;
        
        // Minor optimization: only draw if actually on screen vertically
        if (p.y > -drawSize && p.y < height + drawSize) {
          ctx.drawImage(
            glowSprite, 
            p.x - drawSize / 2, 
            p.y - drawSize / 2, 
            drawSize, 
            drawSize
          );
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    // --- Tab Switching Safety ---
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        // Reset timestamp so returning to the tab doesn't simulate a massive time jump
        lastTimestamp = performance.now();
        animationFrameId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Kickoff
    lastTimestamp = performance.now();
    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />;
}