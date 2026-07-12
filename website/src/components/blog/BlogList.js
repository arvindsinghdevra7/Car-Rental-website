'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock } from 'react-icons/fa';
import { BLOG_POSTS } from '@/data/blogData';

export default function BlogList() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] text-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 space-y-2 sm:space-y-3"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">LATEST ARTICLES</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">Explore Our Travel Guides</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {BLOG_POSTS.map((post) => (
            <motion.div
              key={post.id}
              variants={itemVariants}
              className="bg-white border border-zinc-200/80 rounded-2xl overflow-hidden hover:border-red-600/30 hover:translate-y-[-4px] transition-all duration-300 flex flex-col group shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            >
              {/* Blog Image Header */}
              <div className="relative h-[160px] w-full bg-zinc-50 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Pill Tag */}
                <span className="absolute top-3 left-3 bg-red-600 text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full text-white">
                  {post.category}
                </span>
              </div>

              {/* Blog Content Details */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Meta Dates & Read Time */}
                  <div className="flex items-center gap-4 text-[10px] sm:text-xs text-zinc-400 font-medium">
                    <span className="flex items-center gap-1.5">
                      <FaCalendarAlt />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FaClock />
                      {post.readTime}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300 line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                {/* Read More Link Trigger */}
                <div className="pt-2 border-t border-zinc-100">
                  <Link 
                    href={`/blog/${post.id}`} 
                    className="text-xs font-extrabold text-red-600 hover:text-red-700 transition-colors uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    Read Full Article →
                  </Link>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
