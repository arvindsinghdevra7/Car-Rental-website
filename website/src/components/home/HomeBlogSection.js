'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaArrowRight } from 'react-icons/fa';

export default function HomeBlogSection() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/public`);
        if (res.ok) {
          const data = await res.json();
          setPosts(data.slice(0, 3));
        }
      } catch (e) {
        console.error('Failed to fetch blog posts:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading || posts.length === 0) return null;

  return (
    <section className="bg-[#f8f8f7] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-red-600 text-xs font-black uppercase tracking-widest">From The Blog</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 mt-1 leading-tight">
              Latest Travel Guides
            </h2>
            <p className="text-zinc-500 text-sm mt-2 font-medium max-w-md">
              Explore Rajasthan road trip guides, self-drive tips, and hidden gems.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-extrabold text-sm uppercase tracking-wider shrink-0 group"
          >
            View All Posts
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" size={11} />
          </Link>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-zinc-200/60 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Thumbnail */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-zinc-100">
                  <Image
                    src={post.featureImage}
                    alt={post.blogTitle}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category badge */}
                  {post.category && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-4 text-[11px] text-zinc-400 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <FaCalendarAlt size={9} className="text-red-500" />
                      {new Date(post.scheduledAt || post.publishedDate).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </span>
                    {post.readTime && (
                      <span className="flex items-center gap-1.5">
                        <FaClock size={9} className="text-red-500" />
                        {post.readTime}
                      </span>
                    )}
                  </div>

                  <h3 className="text-zinc-900 font-extrabold text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-red-600 transition-colors">
                    {post.blogTitle}
                  </h3>

                  {post.subtitle && (
                    <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2 font-medium">
                      {post.subtitle}
                    </p>
                  )}

                  <span className="inline-flex items-center gap-1.5 text-red-600 font-extrabold text-xs uppercase tracking-wider mt-1">
                    Read More <FaArrowRight size={9} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
