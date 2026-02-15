import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-teal-600 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900 to-teal-600 opacity-90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Trusted Care for <span className="text-orange-400">Your Family</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-teal-50">
            Professional babysitting, elderly care, and specialized support at your doorstep. Safe, reliable, and verified.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/services" className="bg-orange-500 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-orange-600 transition-transform transform hover:scale-105 shadow-lg">
              Find a Caretaker
            </Link>
            <Link href="/about" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-teal-900 transition-colors">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Care.xyz?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our mission is to make caregiving easy, dependable, and accessible. We connect you with verified professionals who treat your family like their own.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-teal-50 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 text-teal-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Verified Professionals</h3>
              <p className="text-gray-600">Every caretaker undergoes a strict background check and skill verification process.</p>
            </div>
            <div className="p-6 bg-orange-50 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Flexible Booking</h3>
              <p className="text-gray-600">Book for a few hours, a day, or long-term. We adapt to your schedule.</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Compassionate Care</h3>
              <p className="text-gray-600">We prioritize empathy and kindness, ensuring your loved ones feel supported.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600">Tailored care solutions for every need.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Baby Care */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="h-48 bg-pink-100 flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                <span className="text-6xl">👶</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Baby Care</h3>
                <p className="text-gray-600 mb-4">Safe and engaging babysitting for infants and toddlers. Our sitters are trained in early child development.</p>
                <Link href="/services/baby-care" className="text-teal-600 font-semibold hover:text-teal-800 flex items-center">
                  Learn More <span className="ml-2">→</span>
                </Link>
              </div>
            </div>

            {/* Elderly Care */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="h-48 bg-teal-100 flex items-center justify-center group-hover:bg-teal-200 transition-colors">
                <span className="text-6xl">👴</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Elderly Care</h3>
                <p className="text-gray-600 mb-4">Companionship and assistance for seniors. We help with daily activities and medication reminders.</p>
                <Link href="/services/elderly-care" className="text-teal-600 font-semibold hover:text-teal-800 flex items-center">
                  Learn More <span className="ml-2">→</span>
                </Link>
              </div>
            </div>

            {/* Sick People Service */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="h-48 bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                <span className="text-6xl">🏥</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Sick People Service</h3>
                <p className="text-gray-600 mb-4">Specialized attention for those recovering from illness or surgery. Professional and attentive support.</p>
                <Link href="/services/sick-care" className="text-teal-600 font-semibold hover:text-teal-800 flex items-center">
                  Learn More <span className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">What Families Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-teal-800 p-8 rounded-xl relative">
              <span className="text-6xl text-teal-600 absolute top-4 left-4 opacity-50">"</span>
              <p className="text-lg italic mb-6 relative z-10">Care.xyz was a lifesaver when my mother needed post-surgery assistance. The caretaker was kind, professional, and very attentive.</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center font-bold text-white mr-3">S</div>
                <div>
                  <p className="font-bold">Sarah Jenkins</p>
                  <p className="text-teal-300 text-sm">Mother of 2</p>
                </div>
              </div>
            </div>
            <div className="bg-teal-800 p-8 rounded-xl relative">
              <span className="text-6xl text-teal-600 absolute top-4 left-4 opacity-50">"</span>
              <p className="text-lg italic mb-6 relative z-10">Finding a reliable babysitter used to be so stressful. Now I can book in minutes and have peace of mind knowing they are verified.</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-400 rounded-full flex items-center justify-center font-bold text-white mr-3">M</div>
                <div>
                  <p className="font-bold">Michael Chen</p>
                  <p className="text-teal-300 text-sm">Working Dad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
