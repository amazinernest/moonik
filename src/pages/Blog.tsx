import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPostsData } from '../data/blog';
import { Sparkles, Calendar, Clock, ArrowUpRight, Search } from 'lucide-react';
import { CTASection } from '../components/CTASection';

export const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['All', 'Mental Health', 'Wellness', 'Education', 'Personal Development', 'Research'];

  const filteredPosts = blogPostsData.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="w-full">
      {/* Header Banner */}
      <section className="bg-brand-dark text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-primary text-xs font-semibold uppercase tracking-eyebrow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Knowledge & Perspectives</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight">
            Blog & <span className="font-serif-italic font-normal text-brand-primary">News</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Professional insights on mental health awareness, continuous learning, physical wellness, and evidence-based practice.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-12 bg-white border-b border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                    selectedCategory === cat
                      ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                      : 'bg-brand-bg text-brand-dark border-brand-border hover:border-brand-primary/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-brand-bg border border-brand-border rounded-full text-xs text-brand-dark focus:outline-none focus:border-brand-primary transition-colors"
              />
              <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-3" />
            </div>

          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 lg:py-24 bg-brand-bg border-b border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 text-brand-muted space-y-3">
              <p className="text-lg font-heading font-semibold">No articles found matching your criteria.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="text-xs text-brand-primary font-bold hover:underline"
              >
                Reset filters & search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="jurisvia-card group bg-white rounded-3xl overflow-hidden border border-brand-border shadow-premium hover:shadow-premium-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-dark/90 text-white backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-4 text-xs text-brand-muted mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-brand-primary" /> {post.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-xl font-heading font-bold text-brand-dark group-hover:text-brand-primary transition-colors line-clamp-2 mb-3">
                        {post.title}
                      </h3>

                      <p className="text-xs text-brand-muted line-clamp-3 leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-xs font-bold text-brand-primary flex items-center justify-between pt-4 border-t border-brand-border/60 group-hover:underline"
                    >
                      <span>Read Full Article</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

      <CTASection />
    </main>
  );
};
