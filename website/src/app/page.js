export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          🚗 ParthRental — Car Rental
        </h1>
        <p className="text-xl mb-8">
          Best cars at the best prices. Book now!
        </p>
        <a
          href="/cars"
          className="bg-white text-blue-600 font-bold px-8 py-3 rounded-lg text-lg hover:bg-gray-100"
        >
          View Cars
        </a>
      </section>

      {/* Features Section */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-10">Why Choose Us?</h2>
        <div className="flex justify-center gap-10 flex-wrap">
          <div className="p-6 border rounded-lg w-60">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="font-bold text-xl">Best Prices</h3>
            <p className="text-gray-500">Affordable rates daily</p>
          </div>
          <div className="p-6 border rounded-lg w-60">
            <div className="text-4xl mb-3">🚘</div>
            <h3 className="font-bold text-xl">Premium Cars</h3>
            <p className="text-gray-500">Top brands available</p>
          </div>
          <div className="p-6 border rounded-lg w-60">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold text-xl">Quick Booking</h3>
            <p className="text-gray-500">Book in minutes</p>
          </div>
        </div>
      </section>
    </main>
  );
}
