import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { PageTransition } from '../components/layout/PageTransition';
import { team, timeline } from '../data/mockData';
import { Target, Lightbulb, Users, Award, Shield, HeartHandshake } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

const values = [
  { icon: Shield, title: 'Integrity', desc: 'Operating with complete transparency and accountability in everything we do.' },
  { icon: HeartHandshake, title: 'Compassion', desc: 'Approaching every community and individual with empathy and respect.' },
  { icon: Users, title: 'Empowerment', desc: 'Enabling people to build their own sustainable futures rather than fostering dependence.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Finding creative, scalable solutions to complex social challenges.' },
];

export default function About() {
  return (
    <PageTransition>
      {/* 1. HERO */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/60 z-10" />
          <img src="/about-hero.jpg" alt="About Inamigos Foundation" className="w-full h-full object-cover object-center" />
        </div>
        <div className="container relative z-20 px-4 md:px-6 pt-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <Breadcrumbs items={[{ label: 'About Us' }]} />
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">Our Story</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto font-medium">
              From a small initiative in Mumbai to a nationwide movement transforming thousands of lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. OUR STORY NARRATIVE */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-primary font-poppins text-center">Founded in 2010 with a Simple Belief</h2>
            
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-xl leading-relaxed text-muted-foreground mb-8">
                Inamigos Foundation began its journey in a small community center in Mumbai with just 5 passionate volunteers. Our initial goal was simple: provide after-school tutoring to 50 children who lacked access to quality education. 
              </p>
              <p className="text-xl leading-relaxed text-muted-foreground mb-8">
                What we quickly realized was that education couldn't be solved in isolation. A child cannot focus on learning if they are hungry, or if their family is struggling with severe health issues. This realization shifted our entire paradigm.
              </p>
              <p className="text-xl leading-relaxed text-muted-foreground mb-8">
                Today, we operate across 28 states, taking a holistic approach to community development. By simultaneously addressing education, healthcare, women's empowerment, and environmental sustainability, we help communities build a foundation that lasts generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUES */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">What Drives Us</h2>
            <h3 className="text-4xl md:text-5xl font-black">Our Core Values</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card p-8 rounded-3xl border border-border hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <val.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold mb-3 font-poppins">{val.title}</h4>
                <p className="text-muted-foreground">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP TEAM */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">The People Behind</h2>
            <h3 className="text-4xl md:text-5xl font-black">Leadership Team</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="relative rounded-[32px] overflow-hidden aspect-[3/4] mb-6">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold font-poppins">{member.name}</h4>
                  <p className="text-primary font-medium">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACHIEVEMENTS & CERTIFICATES */}
      <section className="py-24 bg-primary text-white">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Recognition</h2>
            <h3 className="text-4xl md:text-5xl font-black">Awards & Transparency</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: '80G Tax Exemption', desc: 'Registered under Section 80G of the Income Tax Act.' },
              { title: 'FCRA Registered', desc: 'Authorized to receive foreign contributions legally.' },
              { title: 'ISO 9001:2015', desc: 'Certified for quality management in NGO operations.' }
            ].map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white/10 backdrop-blur border border-white/20 p-10 rounded-[32px] text-center"
              >
                <Award className="w-16 h-16 text-accent mx-auto mb-6" />
                <h4 className="text-2xl font-bold mb-4 font-poppins">{cert.title}</h4>
                <p className="text-white/80">{cert.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
