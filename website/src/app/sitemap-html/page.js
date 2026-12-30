import Link from 'next/link';
import { FaHome, FaInfoCircle, FaCar, FaConciergeBell, FaBlog, FaPhone, FaShieldAlt, FaFileAlt, FaChevronRight, FaMapMarkedAlt, FaPlaneArrival, FaGlassCheers } from 'react-icons/fa';
import { buildMetadata, fetchSeoData } from '@/lib/seoHelper';

export async function generateMetadata() {
  const customSeo = await fetchSeoData('/sitemap-html');
  if (customSeo) return buildMetadata(customSeo, '/sitemap-html');
  return buildMetadata({
    metaTitle: 'Sitemap | Parth Rental - Car & Bike Rental Udaipur',
    metaDescription: "Browse all pages of Parth Rental - Udaipur's premium self-drive car and bike rental service. Find cars, bikes, blogs, services and more.",
  }, '/sitemap-html');
}

async function fetchBlogs() {
  try {
    const res = await fetch(`${process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL}/blogs/public`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function fetchCars() {
  try {
    const res = await fetch(`${process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL}/cars`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function fetchTours() {
  try {
    const res = await fetch(`${process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL}/tours`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function fetchTourPackages() {
  try {
    const res = await fetch(`${process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL}/tour-packages`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

const staticPages = [
  { name: 'Home', href: '/', icon: FaHome, desc: 'Parth Rental - Best Car & Bike Rental in Udaipur' },
  { name: 'About Us', href: '/about-us', icon: FaInfoCircle, desc: 'Our story, mission and the team behind Parth Rental' },
  { name: 'Our Fleet', href: '/cars', icon: FaCar, desc: 'Browse all available self-drive cars, SUVs and bikes' },
  { name: 'Udaipur Airport Taxi', href: '/udaipur-airport-taxi', icon: FaPlaneArrival, desc: '24/7 on-time Maharana Pratap Airport (UDR) pickup & drop cabs' },
  { name: 'Wedding Car Rental Udaipur', href: '/wedding-car-rental-udaipur', icon: FaGlassCheers, desc: 'Luxury Baraat entry cars, Thar 4x4, Fortuner and guest fleets' },
  { name: 'Services', href: '/services', icon: FaConciergeBell, desc: 'Wedding fleet, airport transfers, corporate bookings and more' },
  { name: 'Tours & Excursions', href: '/tours', icon: FaMapMarkedAlt, desc: 'Day trips and tour packages from Udaipur' },
  { name: 'Multi-Day Tour Packages', href: '/tour-packages', icon: FaMapMarkedAlt, desc: 'Curated multi-day Rajasthan tour packages' },
  { name: 'Blog', href: '/blog', icon: FaBlog, desc: 'Travel guides, road trip tips and Udaipur driving guides' },
  { name: 'Contact Us', href: '/contact-us', icon: FaPhone, desc: 'Get in touch with us for bookings and queries' },
  { name: 'Privacy Policy', href: '/privacy-policy', icon: FaShieldAlt, desc: 'How we handle and protect your personal data' },
  { name: 'Terms & Conditions', href: '/terms-and-conditions', icon: FaFileAlt, desc: 'Rental agreement terms and usage policies' },
];

export default async function SitemapPage() {
  const [blogs, cars, tours, tourPackagesData] = await Promise.all([fetchBlogs(), fetchCars(), fetchTours(), fetchTourPackages()]);

  const carPages = cars.map(car => ({
    name: `${car.brand} ${car.model}`,
    href: `/cars`,
    desc: `${car.category} · ${car.isAvailable ? 'Available' : 'Unavailable'}`,
  }));

  const tourPages = tours.map(tour => ({
    name: tour.title,
    href: `/tours/${tour.slug || tour._id}`,
    desc: tour.shortDescription,
  }));

  const tourPackagePages = tourPackagesData.map(pkg => ({
    name: pkg.title,
    href: `/tour-packages/${pkg.slug || pkg._id}`,
    desc: pkg.shortDescription || pkg.title,
  }));

  const blogPages = blogs.map(blog => ({
    name: blog.blogTitle || blog.title,
    href: `/blog/${blog.slug || blog._id}`,
    desc: blog.subtitle || blog.metaDescription || 'Travel guide and rental tips',
    date: blog.formattedDate || (blog.createdAt ? new Date(blog.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : null),
  }));

  return (
    <main className="min-h-screen bg-white text-zinc-900 pt-12 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Page Header */}
        <div className="mb-14 text-center space-y-3">
          <p className="text-red-600 text-xs font-black uppercase tracking-widest">Navigation</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">Website Sitemap</h1>
          <div className="w-14 h-[3px] bg-red-600 mx-auto mt-3"></div>
          <p className="text-zinc-500 text-sm max-w-lg mx-auto pt-2">
            A complete directory of all pages on Parth Rental. Find everything from our vehicle fleet to travel blogs.
          </p>
        </div>

        <div className="space-y-12">

          {/* Section 1: Main Pages */}
          <section>
            <h2 className="text-base font-black uppercase tracking-widest text-zinc-400 mb-5 pb-3 border-b border-zinc-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block"></span>
              Main Pages
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {staticPages.map((page) => {
                const Icon = page.icon;
                return (
                  <Link
                    key={page.href}
                    href={page.href}
                    className="flex items-start gap-4 p-4 rounded-xl border border-zinc-100 hover:border-red-500/30 hover:bg-red-50/30 transition-all duration-200 group"
                  >
                    <div className="w-9 h-9 bg-red-600/10 text-red-600 rounded-xl flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-red-600 group-hover:text-white transition-all duration-200">
                      <Icon size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-zinc-900 group-hover:text-red-600 transition-colors">{page.name}</span>
                        <FaChevronRight size={8} className="text-zinc-300 group-hover:text-red-500 transition-colors" />
                      </div>
                      <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">{page.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Section 2: Vehicle Fleet */}
          {carPages.length > 0 && (
            <section>
              <h2 className="text-base font-black uppercase tracking-widest text-zinc-400 mb-5 pb-3 border-b border-zinc-100 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block"></span>
                Our Vehicle Fleet ({carPages.length} vehicles)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {carPages.map((car, i) => (
                  <Link
                    key={i}
                    href={car.href}
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-zinc-100 hover:border-red-500/30 hover:bg-red-50/30 transition-all duration-200 group"
                  >
                    <div className="w-7 h-7 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-all duration-200">
                      <FaCar size={12} className="text-zinc-500 group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-zinc-900 group-hover:text-red-600 transition-colors truncate">{car.name}</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5 truncate">{car.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Section 2b: Tours & Excursions */}
          {tourPages.length > 0 && (
            <section>
              <h2 className="text-base font-black uppercase tracking-widest text-zinc-400 mb-5 pb-3 border-b border-zinc-100 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block"></span>
                Tours & Excursions ({tourPages.length} packages)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {tourPages.map((tour, i) => (
                  <Link
                    key={i}
                    href={tour.href}
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-zinc-100 hover:border-red-500/30 hover:bg-red-50/30 transition-all duration-200 group"
                  >
                    <div className="w-7 h-7 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-all duration-200">
                      <FaMapMarkedAlt size={12} className="text-zinc-500 group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-zinc-900 group-hover:text-red-600 transition-colors truncate">{tour.name}</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5 truncate">{tour.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Section 2c: Tour Packages */}
          {tourPackagePages.length > 0 && (
            <section>
              <h2 className="text-base font-black uppercase tracking-widest text-zinc-400 mb-5 pb-3 border-b border-zinc-100 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block"></span>
                Multi-Day Tour Packages ({tourPackagePages.length} packages)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {tourPackagePages.map((pkg, i) => (
                  <Link
                    key={i}
                    href={pkg.href}
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-zinc-100 hover:border-red-500/30 hover:bg-red-50/30 transition-all duration-200 group"
                  >
                    <div className="w-7 h-7 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-all duration-200">
                      <FaMapMarkedAlt size={12} className="text-zinc-500 group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-zinc-900 group-hover:text-red-600 transition-colors truncate">{pkg.name}</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5 truncate">{pkg.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Section 3: Blog Posts */}
          <section>
            <h2 className="text-base font-black uppercase tracking-widest text-zinc-400 mb-5 pb-3 border-b border-zinc-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block"></span>
              Blog & Travel Guides ({blogPages.length > 0 ? blogPages.length : 'Loading'} articles)
            </h2>
            {blogPages.length > 0 ? (
              <div className="space-y-2">
                {blogPages.map((blog, i) => (
                  <Link
                    key={i}
                    href={blog.href}
                    className="flex items-start justify-between gap-4 p-4 rounded-xl border border-zinc-100 hover:border-red-500/30 hover:bg-red-50/30 transition-all duration-200 group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-7 h-7 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-all duration-200 mt-0.5">
                        <FaBlog size={11} className="text-zinc-500 group-hover:text-white transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-zinc-900 group-hover:text-red-600 transition-colors leading-snug">{blog.name}</p>
                        <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed line-clamp-1">{blog.desc}</p>
                      </div>
                    </div>
                    {blog.date && (
                      <span className="text-[10px] text-zinc-400 font-semibold shrink-0 mt-1">{blog.date}</span>
                    )}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-xl border border-zinc-100 text-center text-zinc-400 text-sm">
                No blog posts published yet. Check back soon!
              </div>
            )}
          </section>

        </div>

        {/* Footer note */}
        <div className="mt-16 pt-8 border-t border-zinc-100 text-center">
          <p className="text-zinc-400 text-xs">
            For search engines, view our{' '}
            <a href="/sitemap.xml" target="_blank" className="text-red-600 hover:underline font-semibold">XML Sitemap</a>
            {' '}·{' '}
            <a href="/robots.txt" target="_blank" className="text-red-600 hover:underline font-semibold">Robots.txt</a>
          </p>
        </div>

      </div>
    </main>
  );
}
