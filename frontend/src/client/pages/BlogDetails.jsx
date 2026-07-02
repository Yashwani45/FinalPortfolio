import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { Calendar, Clock, ArrowLeft, Tag, BookOpen } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../sections/Footer';
import CustomCursor from '../../components/CustomCursor';
import InteractiveBackground from '../../components/InteractiveBackground';

const BlogDetails = () => {
  const { slugOrId } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/blogs/post/${slugOrId}`);
        if (res.data?.blog) {
          setBlog(res.data.blog);
          
          // SEO Updates (Dynamic Head tags injection)
          document.title = res.data.blog.seoTitle || `${res.data.blog.title} | Yashwani Kushwaha`;
          
          const metaDescription = document.querySelector('meta[name="description"]');
          if (metaDescription) {
            metaDescription.setAttribute('content', res.data.blog.seoDescription || res.data.blog.title);
          }
        }
      } catch (err) {
        console.error('Failed to load blog post:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
    
    // Reset SEO title on unmount
    return () => {
      document.title = "Yashwani Kushwaha | Portfolio";
    };
  }, [slugOrId]);

  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  const getReadTime = (content) => {
    if (!content) return '1 min read';
    const words = content.trim().split(/\s+/).length;
    return `${Math.ceil(words / 200)} min read`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-semibold text-slate-400">Loading article...</span>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col items-center justify-center px-4">
        <BookOpen className="w-16 h-16 text-slate-400 mb-4" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Article Not Found</h2>
        <p className="text-sm text-slate-400 mt-2 text-center max-w-sm">
          The blog post you are looking for might have been removed, draft mode enabled, or the link is invalid.
        </p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Portfolio
        </button>
      </div>
    );
  }

  return (
    <>
      <CustomCursor />
      <InteractiveBackground />
      <Navbar />
      
      <main className="min-h-screen pt-28 pb-20 px-4 md:px-8 max-w-4xl mx-auto">
        {/* Back navigation */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 mb-8 transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to home
        </button>

        {/* Blog Post Layout */}
        <article className="glass-card rounded-3xl border border-slate-100 dark:border-slate-800/80 p-6 md:p-10 shadow-xl overflow-hidden">
          {/* Header metadata */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400 mb-5">
            <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full uppercase tracking-wider text-[10px]">
              {blog.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(blog.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {getReadTime(blog.content)}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-800 dark:text-white leading-tight">
            {blog.title}
          </h1>

          {/* Featured Image */}
          {blog.featuredImage && (
            <div className="my-8 rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 h-64 md:h-96">
              <img
                src={blog.featuredImage}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Markdown Content */}
          <div className="prose prose-indigo dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm md:text-base leading-relaxed space-y-4 md:space-y-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <ReactMarkdown>{blog.content}</ReactMarkdown>
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-12 pt-6 border-t border-slate-100 dark:border-slate-800/80">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-850 px-3 py-1 rounded-md border border-slate-200/20"
                >
                  <Tag className="w-3 h-3 text-slate-400" />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </article>
      </main>

      <Footer />
    </>
  );
};

export default BlogDetails;
