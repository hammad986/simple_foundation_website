import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { blogPosts } from '../data/mockData';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';

const categories = ['All', 'Education', 'Environment', 'Empowerment', 'Healthcare'];

export default function Blog() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeTab === 'All' || post.category === activeTab;
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageTransition>
      <section className="pt-32 pb-16 bg-slate-50 dark:bg-slate-900/30">
        <div className="container px-4 md:px-6">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-foreground font-poppins tracking-tight">Our Stories</h1>
          <p className="text-xl text-muted-foreground max-w-2xl font-medium mb-12">
            Read about our field experiences, impact stories, and perspectives on community development.
          </p>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                    activeTab === cat 
                      ? 'bg-primary text-white' 
                      : 'bg-white dark:bg-slate-800 text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="relative w-full md:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border-none rounded-full py-3 pl-12 pr-4 focus:ring-2 focus:ring-primary shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4 md:px-6">
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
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
                          <span className="flex items-center"><User className="w-4 h-4 mr-2" /> {post.author}</span>
                        </div>
                        <h4 className="text-2xl font-bold mb-4 font-poppins group-hover:text-primary transition-colors line-clamp-2">{post.title}</h4>
                        <p className="text-muted-foreground mb-6 line-clamp-3 flex-grow">{post.excerpt}</p>
                        <div className="flex justify-between items-center mt-auto border-t border-border pt-4">
                          <span className="text-sm font-medium text-muted-foreground">{post.readTime}</span>
                          <span className="text-primary font-bold text-sm flex items-center group-hover:translate-x-1 transition-transform">
                            Read More <ArrowRight className="w-4 h-4 ml-1" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-muted-foreground">No articles found matching your criteria.</h3>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
