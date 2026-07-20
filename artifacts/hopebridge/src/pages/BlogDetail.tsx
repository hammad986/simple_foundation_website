import React from 'react';
import { motion } from 'framer-motion';
import { useRoute, Link } from 'wouter';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { blogPosts } from '../data/mockData';
import { Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import NotFound from './NotFound';

export default function BlogDetail() {
  const [match, params] = useRoute('/blog/:slug');
  const slug = params?.slug;
  const post = blogPosts.find(p => p.id === slug);

  if (!post) return <NotFound />;

  return (
    <PageTransition>
      <article className="pb-24">
        {/* Header */}
        <section className="pt-32 pb-16 bg-slate-50 dark:bg-slate-900/30 text-center">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <Breadcrumbs items={[
                { label: 'Blog', path: '/blog' },
                { label: 'Article' }
              ]} />
            </div>
            
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full font-bold text-sm mb-6 uppercase tracking-wider">
              {post.category}
            </span>
            
            <h1 className="text-4xl md:text-6xl font-black mb-8 font-poppins text-foreground leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap justify-center items-center gap-6 text-muted-foreground font-medium">
              <span className="flex items-center"><User className="w-5 h-5 mr-2 text-primary" /> {post.author}</span>
              <span className="flex items-center"><Calendar className="w-5 h-5 mr-2 text-primary" /> {post.date}</span>
              <span className="flex items-center"><Clock className="w-5 h-5 mr-2 text-primary" /> {post.readTime}</span>
            </div>
          </div>
        </section>

        {/* Hero Image */}
        <div className="container px-4 md:px-6 max-w-5xl mx-auto -mt-8 relative z-10 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="aspect-video rounded-[40px] overflow-hidden shadow-2xl"
          >
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>

        {/* Content */}
        <div className="container px-4 md:px-6 max-w-3xl mx-auto">
          <div className="prose prose-lg md:prose-xl dark:prose-invert prose-p:leading-relaxed prose-headings:font-poppins w-full max-w-none">
            <p className="lead text-2xl text-foreground font-medium mb-8">
              {post.excerpt}
            </p>
            
            <p>
              In the heart of rural India, millions of children still lack access to basic educational resources. The disparity between urban and rural educational infrastructure is not just a statistical concern; it is a profound human crisis that limits the potential of generations. When we initiated our campaign, the goal was not merely to build classrooms, but to ignite a passion for learning that could transcend infrastructural limitations.
            </p>
            
            <h2>The Ground Reality</h2>
            
            <p>
              Our field researchers spent six months documenting the daily lives of students in 50 villages. What they found was both heartbreaking and deeply inspiring. Despite the absence of proper desks, reliable electricity, or modern learning tools, the sheer enthusiasm of these children was palpable. They would walk miles under the scorching sun just to attend a makeshift class under a banyan tree.
            </p>
            
            <blockquote>
              "Education is not the filling of a pail, but the lighting of a fire. These children already have the spark; they just need the oxygen of opportunity."
            </blockquote>
            
            <p>
              By partnering with local community leaders, we developed a curriculum that integrates standard academic subjects with practical, localized knowledge. This hybrid approach ensures that education remains relevant to their immediate surroundings while preparing them for broader horizons.
            </p>

            <h2>Looking Ahead</h2>
            
            <p>
              The journey is far from over. Sustainable change requires long-term commitment. We are currently expanding our digital literacy program, providing solar-powered tablets to schools that previously had no access to computers. With continued support from our donors and volunteers, we believe we can bridge this gap entirely within the next decade.
            </p>
          </div>

          {/* Share */}
          <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-6">
            <h4 className="text-xl font-bold font-poppins flex items-center gap-2">
              <Share2 className="w-5 h-5 text-primary" /> Share this article
            </h4>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </PageTransition>
  );
}
