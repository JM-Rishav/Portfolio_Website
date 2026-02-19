import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    name: 'Programming',
    skills: ['Python', 'Bash'],
    color: '#ff6b35',
  },
  {
    name: 'Cloud Platforms',
    skills: ['AWS', 'EKS', 'ECS', 'Lambda', 'S3', 'EC2', 'IAM', 'CloudWatch', 'Snowflake', 'SageMaker', 'Bedrock'],
    color: '#ff8c5a',
  },
  {
    name: 'MLOps',
    skills: ['MLflow', 'Feature Engineering', 'Model Training', 'Evaluation', 'Monitoring', 'Drift Detection', 'MCP', 'LLM', 'RAG', 'Langchain'],
    color: '#ffad7f',
  },
  {
    name: 'Frameworks',
    skills: ['FastAPI', 'Scikit-learn', 'TensorFlow', 'Keras', 'PySpark', 'Flask'],
    color: '#ffcea3',
  },
  {
    name: 'CI/CD & IaC',
    skills: ['Jenkins', 'GitHub Actions', 'Terraform', 'Docker', 'Kubernetes', 'Linux', 'ArgoCD', 'Git', 'Bitbucket'],
    color: '#ff6b35',
  },
  {
    name: 'Observability',
    skills: ['Prometheus', 'Grafana', 'Loki', 'ELK Stack', 'CloudWatch'],
    color: '#ff8c5a',
  },
  {
    name: 'Tools',
    skills: ['Postman', 'Jira', 'Kafka', 'Kong/Konga', 'NGINX', 'KEDA', 'Nexus', 'Istio', 'Service Mesh'],
    color: '#ffad7f',
  },
];

const allSkills = skillCategories.flatMap(cat => 
  cat.skills.map(skill => ({ name: skill, category: cat.name, color: cat.color }))
);

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Title animation
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Skills cloud animation
    if (cloudRef.current) {
      gsap.fromTo(
        cloudRef.current,
        { scale: 3, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Categories animation
    if (categoriesRef.current) {
      gsap.fromTo(
        categoriesRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: categoriesRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Mouse repel effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cloudRef.current) return;
      const rect = cloudRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff6b35]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff6b35]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div ref={titleRef} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-oswald mb-4">
              Skills & <span className="text-[#ff6b35]">Expertise</span>
            </h2>
            <p className="text-[#b0b0b0] max-w-2xl mx-auto">
              A comprehensive toolkit built over years of hands-on experience in 
              DevOps, AIOps, and cloud-native technologies.
            </p>
            <div className="w-20 h-1 bg-[#ff6b35] mx-auto mt-6" />
          </div>

          {/* Skills Cloud */}
          <div
            ref={cloudRef}
            className="relative h-[400px] md:h-[500px] mb-20 overflow-hidden"
            style={{ perspective: '1000px' }}
          >
            {allSkills.map((skill, index) => {
              // Calculate position based on index
              const angle = (index / allSkills.length) * Math.PI * 2;
              const radius = 150 + Math.random() * 100;
              const x = Math.cos(angle) * radius + 50;
              const y = Math.sin(angle) * radius * 0.6 + 50;
              const z = Math.random() * 100 - 50;
              const size = 0.8 + Math.random() * 0.4;

              // Calculate repel from mouse
              const dx = x - (mousePos.x / (cloudRef.current?.offsetWidth || 1)) * 100;
              const dy = y - (mousePos.y / (cloudRef.current?.offsetHeight || 1)) * 100;
              const dist = Math.sqrt(dx * dx + dy * dy);
              const repelX = dist < 20 ? dx * 0.3 : 0;
              const repelY = dist < 20 ? dy * 0.3 : 0;

              return (
                <div
                  key={index}
                  className="skill-tag absolute px-4 py-2 glass rounded-full border border-white/10 text-sm font-medium text-white hover:border-[#ff6b35]/50 hover:text-[#ff6b35] transition-all duration-300 cursor-default"
                  style={{
                    left: `${x + repelX}%`,
                    top: `${y + repelY}%`,
                    transform: `translate(-50%, -50%) scale(${size}) translateZ(${z}px)`,
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  {skill.name}
                </div>
              );
            })}
          </div>

          {/* Skills by Category */}
          <div
            ref={categoriesRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="group p-6 glass rounded-2xl border border-white/10 hover:border-[#ff6b35]/50 transition-all duration-500 card-lift"
              >
                <h3 className="text-lg font-bold font-oswald text-white mb-4 flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIndex) => (
                    <span
                      key={sIndex}
                      className="px-3 py-1 bg-white/5 rounded-full text-xs text-[#b0b0b0] hover:bg-[#ff6b35]/20 hover:text-white transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
