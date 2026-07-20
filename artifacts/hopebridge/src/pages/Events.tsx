import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { events } from '../data/mockData';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export default function Events() {
  return (
    <PageTransition>
      <section className="pt-32 pb-16 bg-slate-50 dark:bg-slate-900/30">
        <div className="container px-4 md:px-6">
          <Breadcrumbs items={[{ label: 'Events' }]} />
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-foreground font-poppins tracking-tight">Events & Campaigns</h1>
          <p className="text-xl text-muted-foreground max-w-2xl font-medium mb-12">
            Join us on the ground. Participate in our upcoming events, charity drives, and community gatherings.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-black font-poppins mb-8 flex items-center gap-3">
              <span className="w-4 h-8 bg-primary rounded-full"></span> Upcoming Events
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {events.filter(e => e.status === 'upcoming').map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card border border-border rounded-[32px] overflow-hidden flex flex-col sm:flex-row group hover:shadow-xl transition-all duration-300"
                >
                  <div className="sm:w-2/5 aspect-square sm:aspect-auto relative overflow-hidden">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary font-bold px-3 py-1 rounded-lg text-sm flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Upcoming
                    </div>
                  </div>
                  <div className="sm:w-3/5 p-8 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold font-poppins mb-3">{event.title}</h3>
                    <div className="flex flex-col gap-2 mb-4 text-muted-foreground font-medium">
                      <div className="flex items-center"><Calendar className="w-5 h-5 mr-2 text-primary" /> {event.date}</div>
                      <div className="flex items-center"><MapPin className="w-5 h-5 mr-2 text-primary" /> {event.location}</div>
                    </div>
                    <p className="text-muted-foreground mb-6 line-clamp-2">{event.description}</p>
                    <button className="self-start px-6 py-3 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors">
                      Register Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-24">
            <h2 className="text-3xl font-black font-poppins mb-8 flex items-center gap-3 text-muted-foreground">
              <span className="w-4 h-8 bg-muted-foreground rounded-full"></span> Past Events
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {events.filter(e => e.status === 'past').map((event, i) => (
                <div key={event.id} className="bg-card rounded-[24px] overflow-hidden border border-border opacity-75 hover:opacity-100 transition-opacity">
                  <div className="aspect-video relative">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold font-poppins mb-2">{event.title}</h4>
                    <div className="text-sm text-muted-foreground mb-4">{event.date} • {event.location}</div>
                    <Link href="/gallery" className="text-primary font-bold flex items-center hover:underline">
                      View Photos <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section className="py-20 bg-primary relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="container px-4 md:px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-black font-poppins mb-6">Host a Fundraiser</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Want to organize an event in your community to support Inamigos Foundation? We provide all the resources you need.
          </p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-white text-primary font-bold text-lg rounded-full shadow-xl hover:scale-105 transition-transform">
            Contact Us
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
