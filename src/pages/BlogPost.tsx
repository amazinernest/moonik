import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogPostsData } from '../data/blog';
import { ArrowLeft, Calendar, Clock, User, Share2, Sparkles } from 'lucide-react';
import { CTASection } from '../components/CTASection';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const post = blogPostsData.find((p) => p.slug === slug || p.id === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-2xl font-bold font-heading text-brand-dark">Article Not Found</h2>
        <p className="text-sm text-brand-muted">The article you are looking for does not exist or has been moved.</p>
        <button onClick={() => navigate('/blog')} className="btn-jurisvia-primary text-xs py-2 px-6">
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <main className="w-full">
      {/* Header Banner */}
      <section className="bg-brand-dark text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center relative z-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-primary hover:underline mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
            <span>{post.category}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/70 pt-2">
            <span className="flex items-center gap-1.5 font-medium">
              <User className="w-4 h-4 text-brand-primary" /> {post.author}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-primary" /> {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Featured Cover Image & Content */}
      <section className="py-16 bg-white border-b border-brand-border/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-brand-bg">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-80 sm:h-[420px] object-cover"
            />
          </div>

          {/* Article HTML Content */}
          <div 
            className="prose prose-lg max-w-none text-brand-dark space-y-6 leading-relaxed text-base sm:text-lg"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share & Author Card */}
          <div className="pt-8 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-sm">
                {post.author.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-bold text-brand-dark">{post.author}</p>
                <p className="text-[11px] text-brand-muted">Moonnik Specialist Contributor</p>
              </div>
            </div>

            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: post.title, url: window.location.href });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Article URL copied to clipboard!');
                }
              }}
              className="btn-jurisvia-secondary text-xs py-2 px-4 flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Article</span>
            </button>
          </div>

        </div>
      </section>

      <CTASection />
    </main>
  );
};
