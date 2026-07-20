import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { PageTransition } from '../components/layout/PageTransition';

export default function NotFound() {
  return (
    <PageTransition className="min-h-screen flex items-center justify-center pt-20 pb-20 relative overflow-hidden bg-background">
      {/* Abstract Background Shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDuration: '4s' }} />
      
      <div className="container mx-auto px-4 text-center z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative inline-block"
        >
          <h1 className="text-[150px] md:text-[200px] font-black leading-none text-transparent bg-clip-text bg-gradient-to-br from-primary via-secondary to-accent">
            404
          </h1>
          <motion.div 
            className="absolute top-1/2 left-0 right-0 h-2 bg-background/80 backdrop-blur-md"
            initial={{ width: 0, x: "50%" }}
            animate={{ width: "110%", x: "-5%" }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
            style={{ transformOrigin: "center" }}
          />
        </motion.div>

        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mt-8 mb-4"
        >
          Oops! Page Not Found
        </motion.h2>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-lg text-muted-foreground max-w-lg mx-auto mb-10"
        >
          The page you're looking for seems to have wandered off on a volunteer mission. Let's get you back on track.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <Link href="/" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/30 group">
            <span className="group-hover:-translate-x-1 transition-transform mr-2">←</span> Back to Home
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  );
}
