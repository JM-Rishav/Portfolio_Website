import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Linkedin, Calendar, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    id: 1,
    title: 'AI & Machine Learning in Edge Computing',
    excerpt: 'Exploring how AI and ML models are being deployed at the edge to reduce latency and improve real-time decision making in distributed systems.',
    image: '/images/blog-ai-ml.jpg',
    date: 'Dec 2024',
    readTime: '5 min read',
    tags: ['AI', 'Machine Learning', 'Edge Computing'],
    linkedinUrl: 'https://www.linkedin.com/posts/jmrsukarna_ai-machinelearning-edgecomputing-activity-7253066573588897792-7vU_',
  },
  {
    id: 2,
    title: 'Linux Commands for Productivity',
    excerpt: 'A curated list of essential Linux commands and shortcuts that can significantly boost your productivity as a DevOps engineer.',
    image: '/images/blog-linux.jpg',
    date: 'Nov 2024',
    readTime: '4 min read',
    tags: ['Linux', 'DevOps', 'Productivity'],
    linkedinUrl: 'https://www.linkedin.com/posts/jmrsukarna_linux-commands-productivity-activity-7252047966893416449-X5yg',
  },
  {
    id: 3,
    title: 'Kubernetes ConfigMaps Best Practices',
    excerpt: 'Deep dive into managing configuration in Kubernetes using ConfigMaps, with real-world examples and common pitfalls to avoid.',
    image: '/images/blog-kubernetes.jpg',
    date: 'Oct 2024',
    readTime: '6 min read',
    tags: ['Kubernetes', 'DevOps', 'ConfigMaps'],
    linkedinUrl: 'https://www.linkedin.com/posts/jmrsukarna_kubernetes-devops-configmaps-activity-7249181999590977536-vuPX',
  },
  {
    id: 4,
    title: 'The ACP: AI, GenAI & MCP Revolution',
    excerpt: 'Understanding the Model Context Protocol (MCP) and how it\'s transforming the way we build and deploy AI applications at scale.',
    image: '/images/blog-genai.jpg',
    date: 'Sep 2024',
    readTime: '7 min read',
    tags: ['GenAI', 'MCP', 'AI'],
    linkedinUrl: 'https://www.linkedin.com/posts/jmrsukarna_ai-genai-mcp-activity-7346007803620184064-5cJ6',
  },
];

export default function Blog() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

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

    // Horizontal scroll animation
    const scrollWidth = track.scrollWidth - window.innerWidth + 100;
    
    gsap.to(track, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top 20%',
        end: () => `+=${scrollWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ff6b35]/5 to-transparent" />

      <div className="relative z-10">
        {/* Section Title */}
        <div ref={titleRef} className="section-padding mb-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold font-oswald mb-4">
                  LinkedIn <span className="text-[#ff6b35]">Blog</span>
                </h2>
                <p className="text-[#b0b0b0] max-w-xl">
                  Sharing insights, learnings, and experiences from my journey in 
                  DevOps, AIOps, and cloud-native technologies.
                </p>
              </div>
              <a
                href="https://linkedin.com/in/jmrsukarna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-[#0077b5] text-white rounded-full hover:bg-[#0077b5]/90 transition-all duration-300 w-fit"
              >
                <Linkedin className="w-5 h-5" />
                Follow on LinkedIn
              </a>
            </div>
            <div className="w-20 h-1 bg-[#ff6b35] mt-6" />
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div ref={scrollContainerRef} className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-8 px-4 sm:px-6 lg:px-8 xl:px-16 2xl:px-24"
            style={{ width: 'fit-content' }}
          >
            {blogPosts.map((post, index) => (
              <article
                key={post.id}
                className="group relative w-[85vw] md:w-[600px] lg:w-[700px] flex-shrink-0"
              >
                <div className="relative h-[400px] md:h-[450px] rounded-2xl overflow-hidden border border-white/10 hover:border-[#ff6b35]/50 transition-all duration-500">
                  {/* Image */}
                  <div className="absolute inset-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040404] via-[#040404]/50 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag, tIndex) => (
                        <span
                          key={tIndex}
                          className="px-3 py-1 bg-[#ff6b35]/20 text-[#ff6b35] text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-bold font-oswald text-white mb-3 group-hover:text-[#ff6b35] transition-colors duration-300">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-[#b0b0b0] mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-[#b0b0b0]">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>

                      {/* Read More Link */}
                      <a
                        href={post.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-[#ff6b35] hover:text-white transition-colors duration-300"
                      >
                        Read on LinkedIn
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </a>
                    </div>
                  </div>

                  {/* Index number */}
                  <div className="absolute top-6 right-6 text-6xl font-bold font-oswald text-white/10">
                    0{index + 1}
                  </div>
                </div>
              </article>
            ))}

            {/* End card */}
            <div className="w-[300px] flex-shrink-0 flex items-center justify-center">
              <a
                href="https://linkedin.com/in/jmrsukarna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-4 p-8 glass rounded-2xl border border-white/10 hover:border-[#ff6b35]/50 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-full bg-[#0077b5] flex items-center justify-center">
                  <Linkedin className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                  <p className="text-white font-medium mb-1">View all posts</p>
                  <p className="text-sm text-[#b0b0b0]">on LinkedIn</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="section-padding mt-8">
          <div className="max-w-7xl mx-auto flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-sm text-[#b0b0b0]">Scroll to explore</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
