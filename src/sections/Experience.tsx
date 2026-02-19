import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Calendar, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    company: 'Nagarro',
    role: 'DevOps/AIOps Engineer',
    period: 'Jan 2026 – Present',
    location: 'Noida, India',
    type: 'work',
    highlights: [
      'Leading AIOps initiatives and MLOps pipeline development',
      'Implementing intelligent automation solutions',
      'Managing cloud-native infrastructure on AWS',
    ],
  },
  {
    company: 'Opstree (Airtel Money)',
    role: 'DevOps/AIOps Engineer',
    period: 'Nov 2024 – Jan 2026',
    location: 'Noida, India',
    type: 'work',
    highlights: [
      'Engineered end-to-end MLOps pipeline on AWS (SageMaker, ECR, S3)',
      'Reduced time-to-production from weeks to under 4 hours',
      'Implemented MLflow for experiment tracking and model versioning',
      'Pioneered AIOps-driven Auto-Remediation on BuildPiper MCP',
      'Slashed MTTR by 60% through intelligent SOPs',
      'Achieved 99.99% system uptime with predictive monitoring',
    ],
  },
  {
    company: 'Ericsson',
    role: 'System Reliability Engineer',
    period: 'Jan 2022 – Nov 2024',
    location: 'Noida, India',
    type: 'work',
    highlights: [
      'Deployed Kubernetes-based solutions, reducing downtime by 20%',
      'Automated workflows with Python and Bash, reducing manual effort by 40%',
      'Improved reliability with Prometheus and Grafana observability',
      'Implemented automated CI/CD pipelines for production deployment',
      'Led system troubleshooting and critical infrastructure issue resolution',
    ],
  },
  {
    company: 'iNeuron Intelligence Pvt. Ltd.',
    role: 'Machine Learning Intern',
    period: 'Feb 2021 – Nov 2021',
    location: 'Remote',
    type: 'internship',
    highlights: [
      'Developed end-to-end ML pipelines using TensorFlow, Keras, and Scikit-learn',
      'Built PySpark-based ETL workflows for large data processing',
      'Deployed ML models with Flask and Docker for production testing',
      'Implemented MLflow for model tracking and artifact management',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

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

    // Timeline line animation
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 1,
          },
        }
      );
    }

    // Experience cards animation
    const cards = timelineRef.current?.querySelectorAll('.experience-card');
    if (cards) {
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { x: index % 2 === 0 ? -50 : 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ff6b35]/5 to-transparent" />

      <div className="relative z-10 section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div ref={titleRef} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-oswald mb-4">
              Work <span className="text-[#ff6b35]">Experience</span>
            </h2>
            <p className="text-[#b0b0b0] max-w-2xl mx-auto">
              A journey through my professional career, building expertise in DevOps, 
              AIOps, and MLOps across diverse organizations.
            </p>
            <div className="w-20 h-1 bg-[#ff6b35] mx-auto mt-6" />
          </div>

          {/* Timeline */}
          <div ref={timelineRef} className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2">
              <div
                ref={lineRef}
                className="w-full h-full timeline-line origin-top"
              />
            </div>

            {/* Experience Cards */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`experience-card relative flex flex-col md:flex-row ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 z-10">
                    <div className="w-full h-full rounded-full bg-[#ff6b35] border-4 border-[#040404] shadow-lg shadow-[#ff6b35]/50" />
                  </div>

                  {/* Content */}
                  <div className={`pl-12 md:pl-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                  }`}>
                    <div className="group relative p-6 glass rounded-2xl border border-white/10 hover:border-[#ff6b35]/50 transition-all duration-500 card-lift">
                      {/* Header */}
                      <div className={`flex flex-col ${
                        index % 2 === 0 ? 'md:items-end' : 'md:items-start'
                      }`}>
                        <div className="flex items-center gap-2 mb-2">
                          <Building2 className="w-4 h-4 text-[#ff6b35]" />
                          <span className="text-sm text-[#b0b0b0]">{exp.company}</span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold font-oswald text-white mb-2">
                          {exp.role}
                        </h3>
                        <div className={`flex flex-wrap items-center gap-4 text-sm text-[#b0b0b0] ${
                          index % 2 === 0 ? 'md:justify-end' : ''
                        }`}>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className={`mt-4 space-y-2 ${
                        index % 2 === 0 ? 'md:text-right' : ''
                      }`}>
                        {exp.highlights.map((highlight, hIndex) => (
                          <li
                            key={hIndex}
                            className="flex items-start gap-2 text-sm text-[#b0b0b0]"
                            style={{ justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start' }}
                          >
                            {index % 2 !== 0 && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b35] mt-2 flex-shrink-0" />
                            )}
                            <span>{highlight}</span>
                            {index % 2 === 0 && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b35] mt-2 flex-shrink-0" />
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
