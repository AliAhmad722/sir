export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to My Store</h1>
        <p className="text-lg mb-6">Shop the best products at affordable prices</p>
        <a
          href="/products"
          className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100"
        >
          Shop Now
        </a>
      </section>

      {/* Featured Products */}
      <section className="py-12 px-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Featured Products</h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
            <img
              src="hp.png"
              alt="Wireless Headphones"
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="text-lg font-semibold mt-4">Wireless Headphones</h3>
            <p className="text-blue-600 font-bold">$99</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
            <img
              src="ww.jpg"
              alt="wraith watch"
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="text-lg font-semibold mt-4">wraith watch</h3>
            <p className="text-blue-600 font-bold">$199</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
            <img
              src="gm.jpeg"
              alt="Gaming Mouse"
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="text-lg font-semibold mt-4">Gaming Mouse</h3>
            <p className="text-blue-600 font-bold">$49</p>
          </div>
        </div>
      </section>
    </main>
  )
}
