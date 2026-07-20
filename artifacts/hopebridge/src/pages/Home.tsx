import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, animate } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Heart, Calendar, ArrowDown, ChevronDown, Plus, Minus, Star, MapPin } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { causes, statistics, testimonials, timeline, blogPosts, projects } from '../data/mockData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import * as Icons from 'lucide-react';

// Reusable Counter Component
const AnimatedCounter = ({ value, suffix = '' }: { value: number, suffix?: string }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.5 }
    );
    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInView && nodeRef.current) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate(v) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(v).toLocaleString() + suffix;
          }
        }
      });
      return () => controls.stop();
    }
    return undefined;
  }, [isInView, value, suffix]);

  return <span ref={nodeRef} className="tabular-nums">0{suffix}</span>;
};

// Dynamic Icon Component
const IconComponent = ({ name, className }: { name: string, className?: string }) => {
  const Icon = (Icons as any)[name] || Icons.HelpCircle;
  return <Icon className={className} />;
};

export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="relative h-[100dvh] min-h-[700px] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src="/hero-home.jpg" 
            alt="Children in rural village" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="container relative z-20 px-4 md:px-6 pt-20 text-center text-white">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm font-medium mb-6 uppercase tracking-widest"
          >
            Award-Winning NGO
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight drop-shadow-lg font-poppins"
          >
            Together We Create <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">Lasting Change</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-2xl font-medium max-w-3xl mx-auto mb-10 text-white/90 drop-shadow-md"
          >
            Empowering marginalized communities through education, healthcare, and sustainable livelihoods — one life at a time.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/donate" className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-[0_0_40px_rgba(15,118,110,0.5)]">
              Donate Now
            </Link>
            <Link href="/volunteer" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-primary font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-xl">
              Volunteer
            </Link>
            <Link href="/about" className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border-2 border-white text-white font-bold text-lg hover:bg-white/10 transition-all">
              Learn More
            </Link>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        >
          <span className="text-white/70 text-sm font-medium mb-2 uppercase tracking-widest">Scroll to discover</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-8 h-12 rounded-full border-2 border-white/50 flex justify-center p-2"
          >
            <div className="w-1.5 h-3 bg-white rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. IMPACT STATISTICS */}
      <section className="py-20 bg-background relative z-30 -mt-8 rounded-t-[40px] md:rounded-t-[60px] shadow-[0_-20px_40px_rgba(0,0,0,0.1)]">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {statistics.map((stat, i) => (
              <motion.div 
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-black text-primary mb-2 font-poppins">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-lg font-medium text-muted-foreground uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR CAUSES */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">What We Do</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-6 font-poppins">Causes We Support</h3>
            <p className="text-lg text-muted-foreground">We focus on holistic community development to ensure sustainable and impactful change across multiple sectors.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {causes.map((cause, i) => (
              <motion.div
                key={cause.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link href={cause.link} className="block group">
                  <div className="glass-panel p-8 rounded-[32px] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(15,118,110,0.1)] hover:border-primary/30 relative overflow-hidden h-full flex flex-col bg-card">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                      <IconComponent name={cause.icon} className="w-32 h-32 text-primary" />
                    </div>
                    
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <IconComponent name={cause.icon} className="w-8 h-8" />
                    </div>
                    
                    <h4 className="text-2xl font-bold mb-4 font-poppins relative z-10 text-foreground">{cause.title}</h4>
                    <p className="text-muted-foreground mb-8 relative z-10 flex-grow">{cause.description}</p>
                    
                    <div className="flex items-center text-primary font-semibold relative z-10">
                      Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MISSION & VISION */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
        <div className="absolute -top-64 -right-64 w-96 h-96 bg-accent rounded-full blur-[128px]"></div>
        <div className="absolute -bottom-64 -left-64 w-96 h-96 bg-secondary rounded-full blur-[128px]"></div>
        
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/10 backdrop-blur-md p-10 md:p-14 rounded-[40px] border border-white/20"
            >
              <div className="w-16 h-16 rounded-full bg-accent text-primary flex items-center justify-center mb-8 shadow-lg">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 font-poppins">Our Mission</h3>
              <p className="text-xl md:text-2xl leading-relaxed text-white/90">
                "Empowering communities through education, healthcare, and sustainable development."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white/10 backdrop-blur-md p-10 md:p-14 rounded-[40px] border border-white/20"
            >
              <div className="w-16 h-16 rounded-full bg-secondary text-white flex items-center justify-center mb-8 shadow-lg">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 font-poppins">Our Vision</h3>
              <p className="text-xl md:text-2xl leading-relaxed text-white/90">
                "A world where every individual has access to opportunity, dignity, and hope."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. SUCCESS STORIES */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Real Impact</h2>
              <h3 className="text-4xl md:text-5xl font-black font-poppins">Faces of Hope</h3>
            </div>
            <Link href="/about" className="flex items-center text-primary font-semibold hover:underline">
              View All Stories <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="group relative rounded-[32px] overflow-hidden"
              >
                <div className="aspect-[4/5] relative">
                  <img 
                    src={i === 0 ? '/project-education.jpg' : i === 1 ? '/project-women.jpg' : '/project-health.jpg'} 
                    alt="Success story" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h4 className="text-2xl font-bold mb-2">{['Aarti, 12', 'Sunita, 34', 'The Patel Family'][i]}</h4>
                    <p className="text-white/80 line-clamp-2">
                      {[
                        'Now attending school regularly and dreaming of becoming a teacher.',
                        'Started her own tailoring business after our skill development workshop.',
                        'Received life-saving treatment through our mobile health clinic initiative.'
                      ][i]}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. JOURNEY TIMELINE */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Our History</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-6 font-poppins">A Journey of Impact</h3>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center Line */}
            <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-border md:-translate-x-1/2" />
            
            {timeline.slice(0, 4).map((item, i) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex items-center justify-between mb-16 last:mb-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Year Marker */}
                <div className="absolute left-[20px] md:left-1/2 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm -translate-x-1/2 z-10 shadow-lg border-4 border-slate-50 dark:border-slate-900">
                  {item.year.slice(2)}
                </div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                  <div className="glass-panel p-8 rounded-3xl bg-card">
                    <span className="text-primary font-bold text-xl mb-2 block">{item.year}</span>
                    <h4 className="text-2xl font-bold mb-3 font-poppins">{item.title}</h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            <div className="mt-16 text-center relative z-10">
              <Link href="/about" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary bg-primary/10 rounded-full hover:bg-primary hover:text-white transition-all">
                View Full Timeline
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VOLUNTEER CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-primary to-slate-900 z-0" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay z-0" />
        
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 text-white text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 drop-shadow-sm font-poppins">Be the Change You Wish to See</h2>
              <p className="text-xl md:text-2xl mb-10 text-white/90 font-medium">Join our community of 500+ volunteers and make a tangible difference in the world.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/volunteer" className="px-8 py-4 rounded-full bg-white text-primary font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-1">
                  Become a Volunteer
                </Link>
                <Link href="/projects" className="px-8 py-4 rounded-full bg-transparent border-2 border-white text-white font-bold text-lg hover:bg-white/10 transition-all hover:-translate-y-1">
                  Explore Projects
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl relative transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="/volunteer-hero.jpg" alt="Volunteers" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-4">
                    <img src="/avatar-1.jpg" className="w-12 h-12 rounded-full border-2 border-white object-cover" alt="" />
                    <img src="/avatar-2.jpg" className="w-12 h-12 rounded-full border-2 border-white object-cover" alt="" />
                    <div className="w-12 h-12 rounded-full border-2 border-white bg-accent flex items-center justify-center text-white font-bold text-sm z-10">+500</div>
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Active Volunteers</div>
                    <div className="text-sm text-muted-foreground">Join them today</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Words of Trust</h2>
            <h3 className="text-4xl md:text-5xl font-black font-poppins">What People Say</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.slice(0, 4).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-panel p-10 rounded-[32px] relative bg-card"
              >
                <div className="text-accent text-6xl font-serif absolute top-6 right-8 opacity-20">"</div>
                <div className="flex gap-1 text-accent mb-6">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-xl md:text-2xl font-medium mb-8 leading-relaxed text-foreground/90">"{item.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={item.avatar} alt={item.name} className="w-16 h-16 rounded-full object-cover shadow-md" />
                  <div>
                    <h4 className="font-bold text-lg font-poppins">{item.name}</h4>
                    <p className="text-primary font-medium">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST NEWS */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Stay Updated</h2>
              <h3 className="text-4xl md:text-5xl font-black font-poppins">Latest Insights</h3>
            </div>
            <Link href="/blog" className="flex items-center text-primary font-semibold hover:underline">
              View All Posts <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
              >
                <Link href={`/blog/${post.id}`} className="block group h-full">
                  <div className="bg-card rounded-[32px] overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-primary text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-8 flex flex-col flex-grow">
                      <div className="flex items-center text-muted-foreground text-sm mb-4 gap-4">
                        <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {post.date}</span>
                      </div>
                      <h4 className="text-xl font-bold mb-4 font-poppins group-hover:text-primary transition-colors line-clamp-2">{post.title}</h4>
                      <p className="text-muted-foreground mb-6 line-clamp-2 flex-grow">{post.excerpt}</p>
                      <div className="flex justify-between items-center mt-auto border-t border-border pt-4">
                        <span className="font-semibold text-sm">{post.author}</span>
                        <span className="text-primary font-semibold text-sm flex items-center group-hover:translate-x-1 transition-transform">
                          Read <ArrowRight className="w-4 h-4 ml-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. PARTNERS MARQUEE */}
      <section className="py-12 bg-background border-t border-b border-border overflow-hidden flex items-center">
        <div className="w-full flex space-x-12 animate-[scroll_30s_linear_infinite] whitespace-nowrap">
          {[1,2,3,4,5,6,7,8].map(num => (
            <div key={num} className="text-2xl font-black font-poppins text-muted-foreground/30 flex items-center gap-3">
              <Star className="w-6 h-6" /> PARTNER CO.
            </div>
          ))}
          {[1,2,3,4,5,6,7,8].map(num => (
            <div key={`copy-${num}`} className="text-2xl font-black font-poppins text-muted-foreground/30 flex items-center gap-3">
              <Star className="w-6 h-6" /> PARTNER CO.
            </div>
          ))}
        </div>
        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* 11. FAQ ACCORDION */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black font-poppins mb-6">Frequently Asked Questions</h2>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border border-border rounded-2xl px-6 py-2 bg-card">
              <AccordionTrigger className="text-lg font-bold font-poppins hover:no-underline">How can I donate?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                You can donate securely online via our Donate page using credit/debit cards, UPI, or net banking. All donations are 80G tax-exempt.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border border-border rounded-2xl px-6 py-2 bg-card">
              <AccordionTrigger className="text-lg font-bold font-poppins hover:no-underline">How do I become a volunteer?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Visit our Volunteer page and fill out the registration form. Our team will contact you within 48 hours for an orientation session.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border border-border rounded-2xl px-6 py-2 bg-card">
              <AccordionTrigger className="text-lg font-bold font-poppins hover:no-underline">Where do you operate?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                We currently operate across 28 states in India, primarily focusing on rural and marginalized urban communities.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border border-border rounded-2xl px-6 py-2 bg-card">
              <AccordionTrigger className="text-lg font-bold font-poppins hover:no-underline">Are you a registered NGO?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Yes, Inamigos Foundation is fully registered under the Societies Registration Act, possesses an 80G tax exemption certificate, and is FCRA compliant.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* 12. NEWSLETTER */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="bg-primary rounded-[40px] p-10 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-white">
              <Heart className="w-16 h-16 mx-auto mb-6 text-accent opacity-80" />
              <h2 className="text-3xl md:text-5xl font-black mb-6 font-poppins">Join Our Mission</h2>
              <p className="text-lg md:text-xl text-white/80 mb-10">Subscribe to our newsletter to receive updates on our impact, upcoming events, and stories of change.</p>
              
              <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-grow px-6 py-4 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
                <button type="submit" className="px-8 py-4 rounded-full bg-accent text-primary font-bold hover:bg-accent/90 transition-colors shadow-lg">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </PageTransition>
  );
}
