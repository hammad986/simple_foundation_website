import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { AnimatedCursor } from './AnimatedCursor';
import { ScrollProgress } from './ScrollProgress';
import { BackToTop } from './BackToTop';
import { LoadingScreen } from './LoadingScreen';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col relative selection:bg-primary/30">
      <LoadingScreen />
      <AnimatedCursor />
      <ScrollProgress />
      <Navbar />
      
      <main className="flex-grow w-full overflow-hidden">
        {children}
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
