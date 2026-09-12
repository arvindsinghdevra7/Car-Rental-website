'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock } from 'react-icons/fa';
export default function BlogList({ initialBlogs = [] }) {
  const [blogs, setBlogs] = useState(initialBlogs);

  // Sync state if props update
  useEffect(() => {
    if (initialBlogs) {
      setBlogs(initialBlogs);
    }
  }, [initialBlogs]);

  const activeList = blogs;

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
        {activeList.length === 0 ? (
          <div className="text-center py-16 text-zinc-500 font-semibold bg-white rounded-2xl border border-zinc-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.01)] max-w-lg mx-auto">
            No travel guides published yet. Check back soon for exciting Rajasthan road trip insights!
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
          {activeList.map((post, idx) => {
            const idOrSlug = post.slug || post.id;
            const title = post.blogTitle || post.title;
            const subtitle = post.subtitle || post.description;
            const image = post.featureImage || post.image || '/blog_road_trip.webp';
            const category = post.category || 'Travel';
            const readTime = post.readTime || '5 min read';
            
            const dateStr = post.formattedDate || post.date;
            const dateParts = dateStr ? dateStr.split(' ') : [];
            const dayVal = dateParts[0] || '14';
            const monthVal = dateParts[1] ? dateParts[1].substring(0, 3).toUpperCase() : 'JUL';

            return (
              <motion.div
                key={idOrSlug}
                variants={itemVariants}
                className="bg-white border border-zinc-200/80 rounded-2xl overflow-hidden hover:border-red-600/30 hover:translate-y-[-4px] transition-all duration-300 flex flex-col group shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
              >
                <Link href={`/blog/${idOrSlug}`} className="flex flex-col h-full w-full cursor-pointer no-underline text-inherit">
                  {/* Blog Image Header */}
                  <div className="relative h-[220px] sm:h-[250px] w-full bg-zinc-50 overflow-hidden">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      priority={idx < 2}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain bg-zinc-100 group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Category Pill Tag */}
                    <span className="absolute top-4 right-4 bg-[#81A4CD] text-[10px] sm:text-xs uppercase font-extrabold tracking-wider px-3.5 py-1.5 text-white rounded shadow-sm z-10">
                      {category}
                    </span>

                    {/* Red Calendar Overlay Date Badge */}
                    <div className="absolute bottom-4 left-4 bg-red-600 text-white w-14 h-14 flex flex-col items-center justify-center font-black shadow-md rounded z-10">
                      <span className="text-base font-black leading-none">{dayVal}</span>
                      <span className="text-[10px] uppercase tracking-wider mt-0.5 font-bold">{monthVal}</span>
                    </div>
                  </div>

                  {/* Blog Content Details */}
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      
                      {/* Title */}
                      <h3 className="text-base sm:text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300 line-clamp-2 leading-snug">
                        {title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed line-clamp-3 font-medium">
                        {subtitle}
                      </p>
                    </div>

                    {/* Read More Link Trigger */}
                    <div className="pt-2 border-t border-zinc-100 flex items-center justify-between">
                      <span 
                        className="text-xs font-extrabold text-red-650 group-hover:text-red-750 transition-colors uppercase tracking-wider flex items-center gap-1.5"
                      >
                        Read Full Article →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
        )}

      </div>
    </section>
  );
}
