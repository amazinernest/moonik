import React from 'react';
import { Link } from 'react-router-dom';
import { blogPostsData } from '../data/blog';
import { ArrowUpRight, BookOpen, Clock, Calendar } from 'lucide-react';

export const BlogSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-white border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="eyebrow-text">Insights & Publication</span>
            <h2 className="heading-section font-heading font-extrabold text-brand-dark tracking-tight">
              Latest Articles &{' '}
              <span className="font-serif-italic font-normal text-brand-primary">Insights</span>
            </h2>
            <p className="text-base text-brand-muted leading-relaxed">
              Expert articles on mental health awareness, professional development, holistic wellness, and evidence-based practice.
            </p>
          </div>

          <Link
            to="/blog"
            className="btn-jurisvia-secondary text-sm py-2.5 px-5 self-start md:self-auto shrink-0"
          >
            <span>View All Articles</span>
            <BookOpen className="w-4 h-4" />
          </Link>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPostsData.map((post) => (
            <article
              key={post.id}
              className="jurisvia-card group bg-brand-bg rounded-3xl overflow-hidden border border-brand-border/80 shadow-sm hover:shadow-premium flex flex-col justify-between"
            >
              <div>
                {/* Image Frame */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-brand-dark/90 text-white backdrop-blur-md px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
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

                  <p className="text-xs text-brand-muted line-clamp-3 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Action Link */}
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

      </div>
    </section>
  );
};
