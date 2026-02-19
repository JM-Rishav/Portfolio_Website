import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Fluid background animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let mouseX = 0;
    let mouseY = 0;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      const particleCount = Math.min(50, Math.floor(window.innerWidth / 30));
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
          color: Math.random() > 0.7 ? '#ff6b35' : '#1a1a1a',
        });
      }
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(4, 4, 4, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        // Mouse interaction
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          particle.vx -= dx * 0.0001;
          particle.vy -= dy * 0.0001;
        }

        particle.x += particle.vx;
        particle.y += particle.vy;

        // Boundary check
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();

        // Draw connections
        particles.slice(i + 1).forEach((other) => {
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(255, 107, 53, ${0.1 * (1 - dist / 100)})`;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    resize();
    createParticles();
    animate();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Entrance animations
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Subtitle typewriter effect
    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { width: 0, opacity: 1 },
        { width: '100%', duration: 0.8, ease: 'none' }
      );
    }

    // Title animation
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll('.char');
      tl.fromTo(
        chars,
        { y: 100, rotateX: 90, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.03,
          ease: 'expo.out',
        },
        '-=0.4'
      );
    }

    // Description
    if (descRef.current) {
      tl.fromTo(
        descRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' },
        '-=0.6'
      );
    }

    // Image
    if (imageRef.current) {
      tl.fromTo(
        imageRef.current,
        { rotateY: 90, scale: 0.8, opacity: 0 },
        { rotateY: 0, scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out' },
        '-=1'
      );
    }
  }, []);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (titleRef.current) {
        titleRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
      if (imageRef.current) {
        imageRef.current.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const titleText = 'RISHAV KUMAR';

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Fluid Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: '#040404' }}
      />

      {/* Content */}
      <div className="relative z-10 w-full section-padding py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Text Content */}
            <div className="order-2 lg:order-1">
              {/* Subtitle */}
              <div className="overflow-hidden mb-4">
                <p
                  ref={subtitleRef}
                  className="text-[#ff6b35] font-oswald text-sm md:text-base tracking-[0.3em] uppercase whitespace-nowrap overflow-hidden"
                  style={{ width: 0 }}
                >
                  DEVOPS / AIOPS ENGINEER
                </p>
              </div>

              {/* Title */}
              <h1
                ref={titleRef}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-oswald mb-6 perspective-1000"
              >
                {titleText.split('').map((char, i) => (
                  <span
                    key={i}
                    className="char inline-block"
                    style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </h1>

              {/* Description */}
              <p
                ref={descRef}
                className="text-lg md:text-xl text-[#b0b0b0] mb-8 max-w-lg opacity-0"
              >
                Building intelligent infrastructure & automating the future. 
                4+ years of experience in DevOps, AIOps, and MLOps.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-10">
                <a
                  href="#experience"
                  className="group flex items-center gap-2 px-8 py-4 bg-[#ff6b35] text-white font-medium rounded-full hover:bg-[#ff6b35]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#ff6b35]/30"
                >
                  View My Work
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                </a>
                <a
                  href="#contact"
                  className="flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 transition-all duration-300"
                >
                  Get in Touch
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <a
                  href="https://linkedin.com/in/jmrsukarna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white hover:bg-[#ff6b35] hover:border-[#ff6b35] transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white hover:bg-[#ff6b35] hover:border-[#ff6b35] transition-all duration-300"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="mailto:rishav.sukarna@gmail.com"
                  className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white hover:bg-[#ff6b35] hover:border-[#ff6b35] transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right: Image */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div
                ref={imageRef}
                className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] opacity-0"
                style={{ perspective: '1000px' }}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-[#ff6b35]/20 blur-3xl scale-110" />
                
                {/* Image container */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 animate-pulse-glow">
                  <img
                    src="/images/hero-portrait.jpg"
                    alt="Rishav Kumar"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating badges */}
                <div className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-full border border-white/10 animate-float">
                  <span className="text-sm font-medium text-[#ff6b35]">4+ Years</span>
                </div>
                <div className="absolute -top-4 -right-4 glass px-4 py-2 rounded-full border border-white/10 animate-float" style={{ animationDelay: '1s' }}>
                  <span className="text-sm font-medium text-white">CKAD Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#040404] to-transparent" />
    </section>
  );
}
