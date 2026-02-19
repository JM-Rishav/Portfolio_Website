import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Award, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Briefcase, value: '4+', label: 'Years Experience' },
  { icon: Award, value: '50+', label: 'Projects Completed' },
  { icon: TrendingUp, value: '99.9%', label: 'Uptime Achieved' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bgTitleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];

    // Background title animation
    if (bgTitleRef.current) {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          if (bgTitleRef.current) {
            gsap.set(bgTitleRef.current, {
              x: `${-10 + self.progress * 20}%`,
            });
          }
        },
      });
      triggers.push(trigger);
    }

    // Content cards animation
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { z: -500, opacity: 0, rotateX: 15 },
        {
          z: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Image animation
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { rotate: -180, scale: 0, opacity: 0 },
        {
          rotate: 0,
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Stats animation
    if (statsRef.current) {
      gsap.fromTo(
        statsRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Title */}
      <div
        ref={bgTitleRef}
        className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none select-none"
        style={{ transform: 'translateX(-10%)' }}
      >
        <span className="text-[20vw] font-bold font-oswald text-stroke opacity-30">
          ABOUT
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image */}
            <div ref={imageRef} className="flex justify-center">
              <div className="relative w-80 h-80">
                {/* Rotating border */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#ff6b35]/30 animate-spin" style={{ animationDuration: '20s' }} />
                
                {/* Image */}
                <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-white/10">
                  <img
                    src="/images/about-portrait.jpg"
                    alt="Rishav Kumar"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-2 left-1/2 w-4 h-4 bg-[#ff6b35] rounded-full" />
                <div className="absolute -bottom-2 left-1/2 w-4 h-4 bg-[#ff6b35] rounded-full" />
                <div className="absolute top-1/2 -left-2 w-4 h-4 bg-white/20 rounded-full" />
                <div className="absolute top-1/2 -right-2 w-4 h-4 bg-white/20 rounded-full" />
              </div>
            </div>

            {/* Right: Content */}
            <div ref={contentRef} style={{ perspective: '1000px' }}>
              <div className="mb-8">
                <h2
                  ref={titleRef}
                  className="text-4xl md:text-5xl font-bold font-oswald mb-4"
                >
                  About <span className="text-[#ff6b35]">Me</span>
                </h2>
                <div className="w-20 h-1 bg-[#ff6b35]" />
              </div>

              <div className="space-y-6 text-[#b0b0b0] leading-relaxed">
                <p>
                  DevOps/AIOps Engineer with <strong className="text-white">4+ years of experience</strong>, 
                  including 2+ years of hands-on AIOps/MLOps experience in deploying, maintaining, and 
                  monitoring ML models in production.
                </p>
                <p>
                  Proficient in structured Python, model deployment, CI/CD automation, cloud (AWS), 
                  and container orchestration using Kubernetes and Docker. Strong understanding of 
                  SDLC lifecycle, DS workflows, and scalable cloud-native architectures.
                </p>
                <p>
                  Skilled in building reliable, robust, and automated pipelines. Experienced working 
                  in Linux/Unix environments with excellent communication, documentation, and 
                  cross-team collaboration skills.
                </p>
              </div>

              {/* Skills Tags */}
              <div className="mt-8 flex flex-wrap gap-2">
                {['Python', 'AWS', 'Kubernetes', 'Docker', 'MLOps', 'CI/CD'].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white hover:bg-[#ff6b35]/20 hover:border-[#ff6b35]/50 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div
            ref={statsRef}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative p-8 glass rounded-2xl border border-white/10 hover:border-[#ff6b35]/50 transition-all duration-500 card-lift"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-[#ff6b35]/10 text-[#ff6b35] group-hover:bg-[#ff6b35] group-hover:text-white transition-all duration-300">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-bold font-oswald text-white">
                      {stat.value}
                    </div>
                    <div className="text-sm text-[#b0b0b0]">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
