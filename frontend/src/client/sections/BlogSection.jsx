import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/blogs?status=published&search=${search}`);
        if (res.data?.blogs) {
          setBlogs(res.data.blogs);
        }
      } catch (err) {
        console.error('Failed to fetch blogs:', err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchBlogs();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  const getReadTime = (content) => {
    if (!content) return '1 min read';
    const words = content.trim().split(/\s+/).length;
    const time = Math.ceil(words / 200);
    return `${time} min read`;
  };

  return (
    <section id="blogs" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            Articles & Insights
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full mt-3" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg text-sm">
            Writing about frontend frameworks, backend designs, system paradigms, and computer engineering.
          </p>
        </div>

        {/* Search bar */}
        <div className="max-w-md mx-auto mb-12 relative">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles by title, content or tag..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm shadow-sm"
          />
        </div>

        {/* Blogs grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass-card rounded-2xl animate-pulse h-96 border border-slate-100 dark:border-slate-800" />
            ))
          ) : blogs.length === 0 ? (
            <div className="col-span-3 text-center text-slate-400 py-12 text-sm">
              {search ? 'No articles found matching your query.' : 'No blog posts published yet.'}
            </div>
          ) : (
            blogs.map((blog) => (
              <motion.div
                key={blog._id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-sm hover:shadow-lg overflow-hidden flex flex-col group h-full cursor-pointer"
                onClick={() => navigate(`/blog/${blog.slug}`)}
              >
                {/* Featured Image */}
                <div className="relative h-44 overflow-hidden bg-slate-900 flex items-center justify-center">
                  <img
                    src={blog.featuredImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=400'}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-350"
                  />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-wider">
                    {blog.category}
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 font-semibold mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(blog.createdAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {getReadTime(blog.content)}
                      </span>
                    </div>

                    <h3 className="text-base md:text-lg font-bold text-slate-800 dark:text-white mt-1 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    
                    {/* Tags */}
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3.5">
                        {blog.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-[9px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:text-indigo-600 pt-3 border-t border-slate-100 dark:border-slate-800/80 cursor-pointer w-fit">
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};

export default BlogSection;
