'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaArrowLeft } from 'react-icons/fa';

export default function BlogPostClient({ post }) {
  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-950 pb-20">
      
      {/* Blog Article Cover Image Header */}
      <section className="relative h-[45vh] sm:h-[60vh] flex items-end bg-zinc-950 text-white overflow-hidden">
        {/* Fill Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover object-center"
            unoptimized={true}
          />
          {/* Solid gradient top-down overlay for maximum readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-black/40"></div>
        </div>

        {/* Text Details Wrapper */}
        <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 pb-8 sm:pb-12 relative z-10 space-y-4">
          {/* Category Badge */}
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-red-600 text-[10px] sm:text-xs uppercase font-extrabold tracking-widest px-3 py-1 rounded-full text-white"
          >
            {post.category}
          </motion.span>

          {/* Headline Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white"
          >
            {post.title}
          </motion.h1>

          {/* Dates & Time meta info */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-6 text-xs sm:text-sm text-zinc-300 font-semibold"
          >
            <span className="flex items-center gap-2">
              <FaCalendarAlt className="text-red-500" />
              {post.date}
            </span>
            <span className="flex items-center gap-2">
              <FaClock className="text-red-500" />
              {post.readTime}
            </span>
          </motion.div>
        </div>
      </section>

      {/* Main Core Content Area */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12 space-y-8">
        
        {/* Back Link Button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link 
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-red-650 hover:text-red-750 transition-colors uppercase tracking-wider"
          >
            <FaArrowLeft size={12} />
            Back to Travel Blog
          </Link>
        </motion.div>

        {/* Content Body Block */}
        <article className="prose prose-zinc max-w-none">
          {post.blogContent ? (
            // Render the rich HTML content directly from Lexical Editor
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              dangerouslySetInnerHTML={{ __html: post.blogContent }} 
              className="styled-blog-content mt-6 leading-relaxed"
            />
          ) : (
            <>
              {/* Introduction blockquote */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-zinc-700 leading-relaxed font-medium italic border-l-4 border-red-600 pl-4 sm:pl-5 mb-8"
              >
                {post.introduction}
              </motion.p>

              {/* Section details list */}
              <div className="space-y-8 mt-6">
                {post.content && post.content.map((section, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="space-y-3"
                  >
                    <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 tracking-tight leading-snug">
                      {section.subheading}
                    </h3>
                    <p className="text-zinc-650 text-sm sm:text-base leading-relaxed">
                      {section.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Conclusion Highlight Section */}
              {post.conclusion && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-zinc-50 border border-zinc-200/60 p-5 sm:p-7 rounded-2xl text-zinc-700 text-sm sm:text-base leading-relaxed mt-10 font-semibold"
                >
                  <h4 className="text-zinc-900 font-extrabold mb-1.5 uppercase tracking-wider text-xs sm:text-sm">Summary Guidance</h4>
                  {post.conclusion}
                </motion.div>
              )}
            </>
          )}
        </article>

      </div>

    </main>
  );
}
