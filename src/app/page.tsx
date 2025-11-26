import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-indigo-600">My App</h1>
            <div className="flex gap-6">
              <Link href="/" className="text-gray-700 hover:text-indigo-600 font-medium">Home</Link>
              <Link href="/about" className="text-gray-700 hover:text-indigo-600 font-medium">About</Link>
              <Link href="/services" className="text-gray-700 hover:text-indigo-600 font-medium">Services</Link>
              <Link href="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">Contact</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Welcome to Our App</h2>
          <p className="text-xl text-gray-700 mb-8">A modern React application built with Next.js and Tailwind CSS</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <Link href="/about" className="p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition cursor-pointer">
              <h3 className="text-2xl font-bold text-indigo-600 mb-2">About Us</h3>
              <p className="text-gray-600">Learn more about our team and mission</p>
            </Link>

            <Link href="/services" className="p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition cursor-pointer">
              <h3 className="text-2xl font-bold text-indigo-600 mb-2">Services</h3>
              <p className="text-gray-600">Explore our comprehensive service offerings</p>
            </Link>

            <Link href="/contact" className="p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition cursor-pointer">
              <h3 className="text-2xl font-bold text-indigo-600 mb-2">Get in Touch</h3>
              <p className="text-gray-600">Contact us for more information</p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
