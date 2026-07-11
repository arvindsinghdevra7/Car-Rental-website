export default function HeroSection() {
  return (
    <section
      className="min-h-screen flex flex-col justify-center px-10 pt-24 relative"
      style={{
        backgroundImage: "url('/hero.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.45)',
          zIndex: 0,
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl text-white">
        <p className="text-red-400 uppercase tracking-widest text-sm font-semibold mb-3">
          Best Car Rental Service
        </p>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          Drive Your <span className="text-red-500">Dream Car</span><br />
          Without the Wait
        </h1>
        <p className="text-xl text-gray-200 mb-8 max-w-xl">
          Premium cars at affordable prices. Book in minutes, drive in style.
          ParthCarRental — No Stress, Just Drive!
        </p>
        <div className="flex gap-4 flex-wrap">
          <a
            href="/cars"
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3 rounded transition text-lg"
          >
            View Cars
          </a>
          <a
            href="/booking"
            className="border-2 border-white hover:bg-white hover:text-black text-white font-bold px-8 py-3 rounded transition text-lg"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
