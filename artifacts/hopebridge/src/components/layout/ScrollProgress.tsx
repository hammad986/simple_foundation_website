import React, { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-[9999] origin-left bg-gradient-to-r from-primary via-secondary to-accent"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
