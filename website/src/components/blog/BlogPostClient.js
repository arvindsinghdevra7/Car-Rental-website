'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCalendarAlt, 
  FaClock, 
  FaArrowLeft, 
  FaListUl, 
  FaChevronDown, 
  FaCar, 
  FaUserCircle 
} from 'react-icons/fa';
import BlogFaq from '@/components/blog/BlogFaq';

export default function BlogPostClient({ post }) {
  const [headings, setHeadings] = useState([]);
  const [processedContent, setProcessedContent] = useState(post.blogContent || '');
  const [isTocOpen, setIsTocOpen] = useState(true);
  const [latestPosts, setLatestPosts] = useState([]);

  // Fetch latest 3 blog posts for sidebar
  useEffect(() => {
    const fetchLatest = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/public`);
        if (res.ok) {
          const data = await res.json();
          // Exclude current post and take first 3
          const filtered = data.filter(b => b.slug !== post.slug).slice(0, 3);
          setLatestPosts(filtered);
        }
      } catch (e) {
        console.error('Failed to fetch latest posts:', e);
      }
    };
    fetchLatest();
  }, [post.slug]);

  // Generate dynamic Table of Contents headings & wrap tables in scroll container
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (post.blogContent) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(post.blogContent, 'text/html');
        const h2Elements = doc.querySelectorAll('h2');
        const parsedList = [];

        h2Elements.forEach((el, index) => {
          const headingId = `toc-heading-${index}`;
          el.id = headingId;
          el.className = 'text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight leading-snug mt-8 mb-4 border-b border-zinc-150 pb-2 scroll-mt-24';
          parsedList.push({
            id: headingId,
            text: el.textContent || el.innerText
          });
        });

        // Wrap and normalize any tables so they fit beautifully on mobile and desktop
        const tables = doc.querySelectorAll('table');
        tables.forEach((table) => {
          table.removeAttribute('width');
          table.removeAttribute('height');
          table.style.width = '100%';
          table.style.minWidth = 'unset';

          // Remove colgroups with fixed pixel widths
          table.querySelectorAll('colgroup, col').forEach((cg) => cg.remove());

          // Clean fixed cell dimensions
          table.querySelectorAll('th, td').forEach((cell) => {
            cell.removeAttribute('width');
            cell.removeAttribute('height');
            if (cell.style) {
              cell.style.width = '';
              cell.style.minWidth = '';
              cell.style.height = '';
            }
          });

          if (!table.parentElement || !table.parentElement.classList.contains('table-scroll-wrapper')) {
            const wrapper = doc.createElement('div');
            wrapper.className = 'table-scroll-wrapper';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
          }
        });

        setHeadings(parsedList);
        setProcessedContent(doc.body.innerHTML);
      } else if (post.content) {
        const parsedList = post.content.map((section, idx) => ({
          id: `mock-heading-${idx}`,
          text: section.subheading
        }));
        setHeadings(parsedList);
      }
    }
  }, [post.blogContent, post.content]);

  // Smooth scroll handler with offset height for sticky navigation bars
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-950 pb-20 w-full relative">
      
      {/* 1. HERO COVER BANNER */}
      <section className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[88vh] flex flex-col justify-center bg-zinc-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover w-full h-full object-center"
          />
          {/* General dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
          {/* Top-left white fade for logo visibility */}
          <div className="absolute top-0 left-0 w-full sm:w-1/2 h-20 bg-gradient-to-br from-white/80 via-white/20 to-transparent pointer-events-none"></div>
        </div>

        {/* Title vertically centered */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white drop-shadow-md text-center max-w-4xl w-full mx-auto"
          >
            {post.title}
          </motion.h1>
        </div>

        {/* Date and time positioned at the bottom left */}
        <div className="absolute bottom-12 sm:bottom-16 left-0 w-full z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-zinc-200 font-semibold"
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
        </div>
      </section>

      {/* 2. THREE COLUMN LAYOUT CONTAINER */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 mt-8 sm:mt-12">
        {/* Back navigation */}
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-red-650 hover:text-red-750 transition-colors uppercase tracking-wider mb-6"
        >
          <FaArrowLeft size={10} /> Back to Blog Feed
        </Link>

        <div className="flex flex-col lg:flex-row gap-6 items-start relative">
          
          {/* COLUMN A: LEFT SIDEBAR (STICKY TOC ONLY) */}
          {headings.length > 0 && (
            <aside 
              style={{ position: 'sticky', top: '90px' }}
              className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 self-start z-10"
            >
              <div className="bg-white border border-zinc-200/80 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.02)] overflow-hidden">
                <button 
                  onClick={() => setIsTocOpen(!isTocOpen)}
                  className="w-full flex items-center justify-between bg-zinc-50/50 hover:bg-zinc-50 text-zinc-900 px-4 py-3.5 border-b border-zinc-200 transition-colors cursor-pointer"
                >
                  <span className="font-extrabold text-xs uppercase tracking-wider flex items-center gap-2">
                    <FaListUl className="text-red-500" /> Table of Contents
                  </span>
                  <FaChevronDown className={`w-3 h-3 text-zinc-500 transition-transform duration-300 ${isTocOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isTocOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <ol className="p-4 space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar list-decimal list-inside text-xs font-bold text-zinc-650">
                        {headings.map((h) => (
                          <li key={h.id} className="leading-relaxed hover:text-red-600 transition-colors">
                            <a 
                              href={`#${h.id}`}
                              onClick={(e) => handleScrollTo(e, h.id)}
                              className="hover:underline align-top inline-block max-w-[85%] truncate ml-1 font-medium"
                            >
                              {h.text}
                            </a>
                          </li>
                        ))}
                      </ol>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </aside>
          )}

          {/* COLUMN B: MIDDLE (MAIN BLOG CONTENT CARD) */}
          <article className="flex-grow min-w-0 w-full max-w-full overflow-hidden bg-white border border-zinc-200/80 rounded-2xl p-4 sm:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.015)] space-y-6">
            <div className="prose prose-zinc max-w-none w-full">
              {post.blogContent ? (
                <div 
                  key={processedContent.length}
                  dangerouslySetInnerHTML={{ __html: processedContent }} 
                  className="styled-blog-content text-zinc-800 leading-relaxed text-sm sm:text-base space-y-4 max-w-full break-words"
                />
              ) : (
                <>
                  <p className="text-base sm:text-lg text-zinc-700 leading-relaxed font-medium italic border-l-4 border-red-600 pl-4 sm:pl-5 mb-8">
                    {post.introduction}
                  </p>

                  <div className="space-y-8 mt-6">
                    {post.content && post.content.map((section, idx) => (
                      <div 
                        key={idx}
                        id={`mock-heading-${idx}`}
                        className="space-y-3 scroll-mt-24"
                      >
                        <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 tracking-tight leading-snug">
                          {section.subheading}
                        </h3>
                        <p className="text-zinc-650 text-sm sm:text-base leading-relaxed">
                          {section.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  {post.conclusion && (
                    <div className="bg-zinc-50 border border-zinc-200/60 p-5 sm:p-7 rounded-2xl text-zinc-700 text-sm sm:text-base leading-relaxed mt-10 font-semibold">
                      <h4 className="text-zinc-900 font-extrabold mb-1.5 uppercase tracking-wider text-xs sm:text-sm">Summary Guidance</h4>
                      {post.conclusion}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* FAQs Section */}
            {post.faqs && post.faqs.length > 0 && (
              <BlogFaq faqs={post.faqs} />
            )}
          </article>

          {/* COLUMN C: RIGHT SIDEBAR (STICKY AUTHOR & FLEET CTAS) */}
          <aside 
            style={{ position: 'sticky', top: '90px' }}
            className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 space-y-6 self-start z-10"
          >
            
            {/* Author Profile Bio Card */}
            <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-[0_4px_25px_rgba(0,0,0,0.02)] text-center space-y-3">
              <div className="flex justify-center">
                <FaUserCircle className="text-zinc-300 text-5xl" />
              </div>
              <div>
                <span className="text-xs font-black uppercase text-zinc-400 block tracking-widest">WRITTEN BY</span>
                <span className="text-zinc-900 font-extrabold text-sm block mt-0.5">{post.author || 'Rajasthan Travel Expert'}</span>
              </div>
              <p className="text-zinc-500 text-[11px] leading-relaxed font-semibold">
                Rajasthan's premium guide planner, designing self-drive routes across Udaipur lakes, fort routes, and Thar desert dunes.
              </p>
            </div>

            {/* Latest Posts Sidebar Card */}
            {latestPosts.length > 0 && (
              <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-[0_4px_25px_rgba(0,0,0,0.02)] space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-2">Latest Posts</h3>
                <div className="space-y-4">
                  {latestPosts.map((lp) => (
                    <Link
                      key={lp._id}
                      href={`/blog/${lp.slug}`}
                      className="flex gap-3 items-start group"
                    >
                      <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-zinc-100">
                        <Image
                          src={lp.featureImage}
                          alt={lp.blogTitle}
                          fill
                          sizes="64px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-zinc-800 text-xs font-bold leading-snug line-clamp-2 group-hover:text-red-600 transition-colors">{lp.blogTitle}</p>
                        <span className="text-[10px] text-zinc-400 font-semibold mt-1 block">
                          {new Date(lp.scheduledAt || lp.publishedDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link href="/blog" className="text-[11px] font-extrabold text-red-600 hover:text-red-700 uppercase tracking-wider block text-center pt-1">View All Posts →</Link>
              </div>
            )}

            {/* Car Rental Booking CTA Card */}
            <div className="bg-zinc-950 border border-zinc-900 text-white rounded-2xl p-5 shadow-xl text-center space-y-4 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-zinc-950 z-0"></div>
              
              <div className="relative z-10 space-y-3">
                <div className="bg-red-600 w-10 h-10 rounded-full flex items-center justify-center mx-auto text-lg text-white shadow-lg">
                  <FaCar />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wider text-white">Explore Udaipur Live</h4>
                <p className="text-zinc-400 text-[11px] leading-relaxed font-medium">
                  Rent a self-drive SUV, luxury Creta, Thar, or cruise scooty to Udaipur's lakes and mount temples.
                </p>
                <Link 
                  href="/cars" 
                  className="bg-red-600 hover:bg-red-750 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl w-full block transition-colors shadow-md hover:shadow-red-600/10 cursor-pointer"
                >
                  Book Self Drive Fleet
                </Link>
              </div>
            </div>

          </aside>

        </div>
      </div>

    </main>
  );
}
