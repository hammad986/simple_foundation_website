import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { projects } from '../data/mockData';
import { ArrowRight } from 'lucide-react';

export default function Projects() {
  return (
    <PageTransition>
      {/* HEADER */}
      <section className="pt-32 pb-16 bg-slate-50 dark:bg-slate-900/30">
        <div className="container px-4 md:px-6">
          <Breadcrumbs items={[{ label: 'Projects' }]} />
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-black mb-6 text-foreground font-poppins tracking-tight">Our Projects</h1>
            <p className="text-xl text-muted-foreground font-medium">
              Explore our diverse initiatives aimed at creating sustainable, long-term impact across multiple sectors.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <Link href={`/projects/${project.id}`} className="group block">
                  <div className="bg-card rounded-[40px] overflow-hidden border border-border shadow-sm hover:shadow-2xl transition-all duration-500">
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-6 left-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-primary uppercase tracking-wider shadow-lg">
                        {project.category}
                      </div>
                    </div>
                    <div className="p-10">
                      <h3 className="text-3xl font-bold mb-4 font-poppins group-hover:text-primary transition-colors">{project.title}</h3>
                      <p className="text-lg text-muted-foreground mb-8 line-clamp-2">{project.description}</p>
                      <div className="flex items-center text-primary font-bold text-lg group-hover:translate-x-2 transition-transform">
                        Explore Initiative <ArrowRight className="w-5 h-5 ml-2" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-black mb-8">Want to support our work?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate" className="px-8 py-4 rounded-full bg-accent text-primary font-bold text-lg hover:bg-accent/90 transition-colors shadow-lg">
              Donate to a Project
            </Link>
            <Link href="/volunteer" className="px-8 py-4 rounded-full border-2 border-white text-white font-bold text-lg hover:bg-white/10 transition-colors">
              Volunteer With Us
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
