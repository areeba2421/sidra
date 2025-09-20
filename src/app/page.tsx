export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Introducing <span className="text-black-600">ProDesk</span> - The Ultimate
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            The all-in-one smart desk designed to make your work faster, healthier,
            and more productive. Built with modern design & cutting-edge tech.
          </p>
          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition">
              Buy Now
            </button>
            <button className="px-6 py-3 rounded-lg border border-gray-300 hover:border-blue-600 hover:text-blue-600 transition">
              Learn More
            </button>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src="ac.jpg"
            alt="ProDesk Showcase"
            className="rounded-xl shadow-lg w-full max-w-md"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Smart Height Control</h3>
              <p className="text-gray-600">
                Switch from sitting to standing in seconds with one touch.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-5xl mb-4">🔋</div>
              <h3 className="text-xl font-semibold mb-2">Wireless Charging</h3>
              <p className="text-gray-600">
                Built-in wireless charger for all your devices.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-2">Eco Friendly</h3>
              <p className="text-gray-600">
                Crafted with sustainable wood and recyclable materials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">See ProDesk in Action</h2>
          <p className="text-lg text-gray-600 mb-10">
            Designed for modern professionals who value both style and
            performance.
          </p>
          <img
            src="ac.jpg"
            alt="ProDesk Showcase"
            className="rounded-2xl shadow-2xl mx-auto"
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">Choose Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl shadow hover:scale-105 transition">
              <h3 className="text-xl font-bold mb-4">Basic</h3>
              <p className="text-3xl font-extrabold text-blue-600 mb-4">$499</p>
              <ul className="text-gray-600 mb-6 space-y-2">
                <li>✔️ Standard height control</li>
                <li>✔️ Basic materials</li>
                <li>✔️ 1-year warranty</li>
              </ul>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Buy Basic
              </button>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl shadow-lg border-2 border-blue-600 hover:scale-105 transition">
              <h3 className="text-xl font-bold mb-4">Pro</h3>
              <p className="text-3xl font-extrabold text-blue-600 mb-4">$899</p>
              <ul className="text-gray-600 mb-6 space-y-2">
                <li>✔️ Smart height control</li>
                <li>✔️ Wireless charging</li>
                <li>✔️ Premium wood finish</li>
              </ul>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Buy Pro
              </button>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl shadow hover:scale-105 transition">
              <h3 className="text-xl font-bold mb-4">Premium</h3>
              <p className="text-3xl font-extrabold text-blue-600 mb-4">$1299</p>
              <ul className="text-gray-600 mb-6 space-y-2">
                <li>✔️ All Pro features</li>
                <li>✔️ Eco-friendly design</li>
                <li>✔️ 3-year warranty</li>
              </ul>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Buy Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">What Our Customers Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow">
              <p className="italic mb-4">
                "ProDesk completely transformed my work-from-home setup. The
                wireless charging is a game changer!"
              </p>
              <h4 className="font-semibold">— Sarah, Designer</h4>
            </div>
            <div className="bg-white p-8 rounded-xl shadow">
              <p className="italic mb-4">
                "Best desk I’ve ever owned. Looks amazing and feels premium.
                Totally worth the investment."
              </p>
              <h4 className="font-semibold">— James, Developer</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="mb-6">
          Subscribe to our newsletter to get product updates & exclusive offers.
        </p>
        <form className="flex justify-center gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-200 transition"
          >
            Subscribe
          </button>
        </form>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>
          <form className="bg-white p-8 rounded-xl shadow space-y-6">
            <div>
              <label className="block text-left font-semibold mb-2">Name</label>
              <input
                type="text"
                className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-left font-semibold mb-2">Email</label>
              <input
                type="email"
                className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-left font-semibold mb-2">Message</label>
              <textarea
                rows={5}
                className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Write your message..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center py-6">
        © 2025 ProDesk. All rights reserved.
      </footer>
    </main>
  );
}
