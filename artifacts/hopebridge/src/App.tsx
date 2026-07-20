import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Layout } from './components/layout/Layout';
import { Toaster } from 'sonner';
import { ThemeProvider } from './components/theme-provider';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Volunteer from './pages/Volunteer';
import Donate from './pages/Donate';
import Events from './pages/Events';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// Using a custom router component to handle framer-motion AnimatePresence properly with wouter
import { Route, Switch, Router as WouterRouter } from 'wouter';

export function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/projects" component={Projects} />
      <Route path="/projects/:slug" component={ProjectDetail} />
      <Route path="/volunteer" component={Volunteer} />
      <Route path="/donate" component={Donate} />
      <Route path="/events" component={Events} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogDetail} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Layout>
          <AnimatePresence mode="wait">
            <Router />
          </AnimatePresence>
        </Layout>
        <Toaster position="bottom-right" richColors />
      </WouterRouter>
    </ThemeProvider>
  );
}
