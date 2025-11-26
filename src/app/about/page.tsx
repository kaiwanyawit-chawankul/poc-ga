import Link from 'next/link';

export default function About() {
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
        <h2 className="text-4xl font-bold text-gray-900 mb-8">About Us</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-indigo-600 mb-4">Our Mission</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We are dedicated to providing innovative solutions that help businesses thrive in the digital age.
              Our team of experienced professionals is committed to delivering exceptional value and service to every client.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              With over 10 years of experience in the industry, we have successfully partnered with hundreds of companies
              to transform their digital presence and achieve their business goals.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-indigo-600 mb-4">Our Team</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Our diverse team brings together expertise from various fields including software development,
              design, marketing, and business strategy.
            </p>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h4 className="font-bold text-gray-900 mb-2">Why Choose Us?</h4>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Proven track record of success</li>
                <li>✓ 24/7 customer support</li>
                <li>✓ Competitive pricing</li>
                <li>✓ Cutting-edge technology</li>
                <li>✓ Dedicated project managers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
