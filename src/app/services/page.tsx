import Link from 'next/link';

export default function Services() {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks and best practices.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance']
    },
    {
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      features: ['User Friendly', 'Cloud Integration', 'Real-time Sync']
    },
    {
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment services.',
      features: ['Auto Scaling', 'Security', 'Cost Effective']
    },
    {
      title: 'Consulting',
      description: 'Expert guidance to transform your digital strategy.',
      features: ['Strategy Planning', 'Technical Audit', 'Implementation']
    }
  ];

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
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
        <p className="text-xl text-gray-700 mb-12">Comprehensive solutions tailored to your needs</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-indigo-600 mb-3">{service.title}</h3>
              <p className="text-gray-700 mb-4">{service.description}</p>
              <div className="space-y-2">
                {service.features.map((feature, i) => (
                  <p key={i} className="text-gray-600">
                    <span className="text-indigo-600 font-bold">•</span> {feature}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to get started?</h3>
          <p className="text-gray-700 mb-6">Let us discuss how we can help your business grow.</p>
          <Link href="/contact" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-bold transition">
            Contact Us Today
          </Link>
        </div>
      </div>
    </main>
  );
}
