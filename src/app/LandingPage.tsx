
'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/GlassCard';
import styles from './Landing.module.css';

import { 
  FiBarChart2, 
  FiTarget, 
  FiFilm, 
  FiCheckSquare, 
  FiCalendar, 
  FiMusic,
  FiDollarSign,
  FiTrendingUp,
  FiBook,
  FiList,
  FiPlayCircle,
  FiHeart,
  FiArrowRight
} from 'react-icons/fi';


const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
   
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let particles: any[] = [];
    const particleCount = 100;
    
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = `rgba(129, 140, 248, ${Math.random() * 0.3 + 0.1})`;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > canvas.width || this.x < 0) {
          this.speedX = -this.speedX;
        }
        
        if (this.y > canvas.height || this.y < 0) {
          this.speedY = -this.speedY;
        }
      }
      
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    function initParticlesArray() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }
    
    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(129, 140, 248, ${0.1 * (1 - distance/100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      
      requestAnimationFrame(animateParticles);
    }
    
    initParticlesArray();
    animateParticles();
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticlesArray();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return <canvas ref={canvasRef} className={styles.particles} />;
};

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
    : '255,255,255';
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

export default function LandingPage() {
  const features = [
    {
      icon: <FiDollarSign size={32} />,
      title: "Finance Tracker",
      description: "Monitor income, taxes, and net pay with insightful visualizations",
      highlights: [
        "Income trends over time",
        "Financial goal setting",
        "AI-powered savings suggestions",
        "Investment insights"
      ],
      integrations: []
    },
    {
      icon: <FiTarget size={32} />,
      title: "Goal Tracker",
      description: "Achieve targets with beautiful progress visualization",
      highlights: [
        "Glowing gradient progress circles",
        "Manual or auto progress updates",
        "Multi-goal management",
        "Completion celebrations"
      ],
      integrations: []
    },
    {
      icon: <FiFilm size={32} />,
      title: "Media Queue",
      description: "Organize watchlists and reading lists in one place",
      highlights: [
        "Platform integration (Netflix, Spotify, etc.)",
        "Time remaining indicators",
        "Carousel navigation",
        "Progress tracking"
      ],
      integrations: [
        { name: "Netflix", color: "#E50914" },
        { name: "Spotify", color: "#1DB954" },
        { name: "Hulu", color: "#1CE783" },
        { name: "Prime", color: "#00A8E1" }
      ]
    },
    {
      icon: <FiList size={32} />,
      title: "To-Do List",
      description: "Master tasks with intuitive organization",
      highlights: [
        "Drag & drop prioritization",
        "Daily completion metrics",
        "Categorized task management",
        "Motivation tracking"
      ],
      integrations: []
    },
    {
      icon: <FiCalendar size={32} />,
      title: "Smart Calendar",
      description: "Sync schedule across platforms",
      highlights: [
        "Google/Outlook integration",
        "Color-coded event types",
        "Deadline reminders",
        "Overlay views"
      ],
      integrations: [
        { name: "Google", color: "#4285F4" },
        { name: "Outlook", color: "#0078D7" },
        { name: "Apple", color: "#A2AAAD" }
      ]
    },
    {
      icon: <FiMusic size={32} />,
      title: "Entertainment Hub",
      description: "Control music and discover new content",
      highlights: [
        "Spotify integration",
        "Mood-based recommendations",
        "Album art display",
        "Direct playback controls"
      ],
      integrations: [
        { name: "Spotify", color: "#1DB954" },
        { name: "Apple Music", color: "#FA2C56" },
        { name: "YouTube", color: "#FF0000" }
      ]
    }
  ];

  const services = [
    { 
      name: "Finance", 
      icon: <FiTrendingUp size={48} />,
      description: "Track income, expenses, and investments",
      color: "rgba(96, 165, 250, 0.1)"
    },
    { 
      name: "Productivity", 
      icon: <FiCheckSquare size={48} />,
      description: "Manage tasks, goals, and schedules",
      color: "rgba(16, 185, 129, 0.1)"
    },
    { 
      name: "Entertainment", 
      icon: <FiHeart size={48} />,
      description: "Curate media and control music",
      color: "rgba(236, 72, 153, 0.1)",
      premium: true
    },
    { 
      name: "Learning", 
      icon: <FiBook size={48} />,
      description: "Track reading and educational goals",
      color: "rgba(245, 158, 11, 0.1)"
    }
  ];

  return (
    <div className={styles.container}>
      <ParticleBackground />
      
      {}
      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <div className={styles.logo}>Lumin</div>
          <nav className={styles.navLinks}>
            <Link href="#features" className={styles.navLink}>Features</Link>
            <Link href="#services" className={styles.navLink}>Services</Link>
            <Link href="#testimonials" className={styles.navLink}>Testimonials</Link>
            <Link href="#pricing" className={styles.navLink}>Pricing</Link>
          </nav>
          <Link href="/login" className={styles.loginButton}>
            Sign In
          </Link>
        </div>
      </header>

      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={styles.title}>
              <span>Organize Your Life,</span>
              <span className={styles.titleGradient}>Elevate Your Potential</span>
            </h1>
            
            <p className={styles.subtitle}>
              The personal dashboard that brings clarity to your daily routine with beautiful, 
              customizable widgets designed for productivity and balance
            </p>
          </motion.div>
          
          <motion.div 
            className={styles.ctaGroup}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/login" className={styles.primaryCta}>
              Start Your Journey
              <FiArrowRight className={styles.ctaIcon} />
            </Link>
            <Link href="#features" className={styles.secondaryCta}>
              <FiPlayCircle size={20} />
              <span>See How It Works</span>
            </Link>
          </motion.div>
        </div>
        
        <motion.div 
          className={styles.heroCards}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <GlassCard className={styles.demoCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon} style={{ background: 'rgba(96, 165, 250, 0.15)' }}>
                <FiTrendingUp size={24} />
              </div>
              <h3>Finances</h3>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.cardMetric}>$2,450</div>
              <div className={styles.cardCaption}>Monthly Income</div>
              <div className={styles.cardGraph}>
                <div className={styles.graphBar} style={{ height: '70%', background: 'linear-gradient(to top, #60a5fa, #3b82f6)' }}></div>
                <div className={styles.graphBar} style={{ height: '50%', background: 'linear-gradient(to top, #60a5fa, #3b82f6)' }}></div>
                <div className={styles.graphBar} style={{ height: '85%', background: 'linear-gradient(to top, #60a5fa, #3b82f6)' }}></div>
                <div className={styles.graphBar} style={{ height: '65%', background: 'linear-gradient(to top, #60a5fa, #3b82f6)' }}></div>
              </div>
            </div>
          </GlassCard>
          
          <GlassCard className={styles.demoCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon} style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
                <FiTarget size={24} />
              </div>
              <h3>Goals</h3>
            </div>
            <div className={styles.progressContainer}>
              <div className={styles.progressFill} style={{ width: '65%' }}></div>
            </div>
            <div className={styles.cardCaption}>Laptop Fund • 65%</div>
            <div className={styles.goalDetails}>
              <div className={styles.goalMetric}>
                <div className={styles.goalValue}>$1,300</div>
                <div className={styles.goalLabel}>Saved</div>
              </div>
              <div className={styles.goalMetric}>
                <div className={styles.goalValue}>$700</div>
                <div className={styles.goalLabel}>To Go</div>
              </div>
            </div>
          </GlassCard>
          
          <GlassCard className={`${styles.demoCard} ${styles.highlightCard}`}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon} style={{ background: 'rgba(245, 158, 11, 0.15)' }}>
                <FiList size={24} />
              </div>
              <h3>Tasks</h3>
            </div>
            <div className={styles.taskList}>
              <div className={styles.taskItem}>
                <div className={styles.taskCheck}></div>
                <span>Complete project proposal</span>
                <div className={styles.taskTime}>Today</div>
              </div>
              <div className={styles.taskItem}>
                <div className={styles.taskCheck}></div>
                <span>Schedule team meeting</span>
                <div className={styles.taskTime}>Today</div>
              </div>
              <div className={styles.taskItem}>
                <div className={styles.taskCheck}></div>
                <span>Review analytics report</span>
                <div className={styles.taskTime}>Tomorrow</div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <section id="services" className={styles.services}>
        <motion.div 
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.sectionTitle}>Your Life, Optimized</h2>
          <p className={styles.sectionSubtitle}>
            Powerful tools designed to work together seamlessly
          </p>
        </motion.div>
        
        <motion.div 
          className={styles.servicesGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className={styles.serviceCard}
              variants={itemVariants}
            >
              {service.premium && (
                <div className={styles.premiumBadge}>PREMIUM</div>
              )}
              <div 
                className={styles.serviceIcon} 
                style={{ backgroundColor: service.color }}
              >
                {service.icon}
              </div>
              <h3 className={styles.serviceName}>{service.name}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section id="features" className={styles.features}>
        <motion.div 
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.sectionTitle}>Custom Widget Ecosystem</h2>
          <p className={styles.sectionSubtitle}>
            Build your perfect dashboard with our modular widget system
          </p>
        </motion.div>
        
        <motion.div 
          className={styles.featuresGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className={styles.featureCardWrapper}
            >
              <GlassCard className={styles.featureCard}>
                <div className={styles.featureHeader}>
                  <div className={styles.featureIcon}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                    <p className={styles.featureDescription}>{feature.description}</p>
                  </div>
                </div>
                
                <div className={styles.featureHighlights}>
                  {feature.highlights.map((highlight, i) => (
                    <div key={i} className={styles.highlightItem}>
                      <div className={styles.highlightBullet}></div>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
                
                {feature.integrations.length > 0 && (
                  <div className={styles.integrationSection}>
                    <div className={styles.integrationLabel}>Seamless Integrations</div>
                    <div className={styles.integrationGrid}>
                      {feature.integrations.map((integration, idx) => (
                        <div 
                          key={idx} 
                          className={styles.integrationBadge}
                          style={{
                            borderColor: integration.color,
                            color: integration.color
                          }}
                        >
                          {integration.name}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className={styles.ctaSection}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard className={styles.ctaCard}>
            <div>
              <h2 className={styles.ctaTitle}>
                Ready to Transform Your Productivity?
              </h2>
              
              <p className={styles.ctaText}>
                Join thousands of users optimizing their daily lives with our smart dashboard
              </p>
              
              <div>
                <Link href="/login" className={styles.primaryCta}>
                  Start Free Trial
                  <FiArrowRight className={styles.ctaIcon} />
                </Link>
                <p className={styles.ctaSubtext}>No credit card required • Cancel anytime</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  );
}