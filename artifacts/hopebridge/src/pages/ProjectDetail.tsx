import React from 'react';
import { motion } from 'framer-motion';
import { useRoute, Link } from 'wouter';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { projects } from '../data/mockData';
import { CheckCircle2, Heart, ArrowRight } from 'lucide-react';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const [match, params] = useRoute('/projects/:slug');
  const slug = params?.slug;
  const project = projects.find(p => p.id === slug);

  if (!project) return <NotFound />;

  // Mock specific data based on category
  const stats = [
    { label: 'Beneficiaries', value: '12,500+' },
    { label: 'Locations', value: '45' },
    { label: 'Volunteers', value: '120+' },
    { label: 'Years Active', value: '8' },
  ];

  const objectives = [
    'Establish sustainable infrastructure in rural areas.',
    'Train local community leaders to take ownership.',
    'Provide continuous support and monitoring for 5 years.',
    'Scale successful models to neighboring districts.'
  ];

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 z-10" />
          <img src={project.image} alt={project.title} className="w-full h-full object-cover object-center" />
        </div>
        
        <div className="container relative z-20 px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="mb-6">
              <Breadcrumbs items={[
                { label: 'Projects', path: '/projects' },
                { label: project.title }
              ]} />
            </div>
            <span className="inline-block px-4 py-2 bg-primary text-white rounded-full font-bold text-sm mb-6 uppercase tracking-wider">
              {project.category}
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 font-poppins">{project.title}</h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium">{project.description}</p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-16">
            
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg dark:prose-invert max-w-none mb-16">
                <h2 className="text-3xl font-bold font-poppins mb-6">Overview</h2>
                <p>
                  This initiative was launched to address the systemic challenges faced by marginalized communities in our operational areas. By focusing on root causes rather than just symptoms, we aim to create a self-sustaining ecosystem of growth and development.
                </p>
                <p>
                  Our approach is deeply participatory. We involve the community at every step—from identifying the specific local needs to designing the interventions and eventually managing the programs themselves. This ensures that our solutions are culturally relevant and widely accepted.
                </p>

                <h2 className="text-3xl font-bold font-poppins mt-12 mb-6">Key Objectives</h2>
                <ul className="space-y-4 list-none pl-0">
                  {objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gallery Grid */}
              <h2 className="text-3xl font-bold font-poppins mb-8">Impact Gallery</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <img src="/gallery-1.jpg" className="rounded-3xl w-full h-64 object-cover" alt="Impact" />
                <img src="/gallery-2.jpg" className="rounded-3xl w-full h-64 object-cover" alt="Impact" />
                <img src="/gallery-3.jpg" className="rounded-3xl w-full h-64 object-cover sm:col-span-2" alt="Impact" />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">
                
                {/* Stats Card */}
                <div className="glass-panel p-8 rounded-[32px]">
                  <h3 className="text-xl font-bold mb-6 font-poppins">Project Impact</h3>
                  <div className="space-y-6">
                    {stats.map((stat, i) => (
                      <div key={i} className="border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="text-3xl font-black text-primary mb-1">{stat.value}</div>
                        <div className="text-muted-foreground font-medium">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Card */}
                <div className="bg-primary text-white p-8 rounded-[32px] text-center">
                  <Heart className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-4 font-poppins">Support This Cause</h3>
                  <p className="text-white/80 mb-8">Your contribution directly funds this initiative and helps us reach more communities.</p>
                  <Link href="/donate" className="block w-full py-4 rounded-full bg-accent text-primary font-bold hover:bg-accent/90 transition-colors">
                    Donate Now
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </PageTransition>
  );
}
