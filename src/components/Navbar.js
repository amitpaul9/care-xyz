'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-teal-600">Care</span>
              <span className="text-2xl font-bold text-orange-500">.xyz</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/" className="text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Home
            </Link>
            {/* <div className="relative group">
              <button className="text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium inline-flex items-center transition-colors">
                Services
                <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 hidden group-hover:block transition-opacity duration-200">
                <Link href="/services/baby-care" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Baby Care</Link>
                <Link href="/services/elderly-care" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Elderly Care</Link>
                <Link href="/services/sick-care" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sick People Service</Link>
              </div>
            </div> */}
            <Link href="/my-bookings" className="text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
              My Bookings
            </Link>
            <Link href="/login" className="bg-teal-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-teal-700 transition-colors shadow-sm">
              Login
            </Link>
            <Link href="/register" className="border border-teal-600 text-teal-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-teal-50 transition-colors">
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white border-t border-gray-100`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link href="/" className="text-gray-700 hover:text-teal-600 block px-3 py-2 rounded-md text-base font-medium">
            Home
          </Link>
          <div className="space-y-1">
            <div className="text-gray-500 px-3 py-2 text-sm font-semibold uppercase tracking-wider">Services</div>
            <Link href="/services/baby-care" className="text-gray-600 hover:text-teal-600 block pl-6 pr-3 py-2 text-base font-medium">Baby Care</Link>
            <Link href="/services/elderly-care" className="text-gray-600 hover:text-teal-600 block pl-6 pr-3 py-2 text-base font-medium">Elderly Care</Link>
            <Link href="/services/sick-care" className="text-gray-600 hover:text-teal-600 block pl-6 pr-3 py-2 text-base font-medium">Sick People Service</Link>
          </div>
          <Link href="/my-bookings" className="text-gray-700 hover:text-teal-600 block px-3 py-2 rounded-md text-base font-medium">
            My Bookings
          </Link>
          <div className="pt-4 pb-2 border-t border-gray-200">
            <div className="flex items-center px-2 space-x-3">
              <Link href="/login" className="block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-md text-base font-medium hover:bg-teal-700">
                Login
              </Link>
              <Link href="/register" className="block w-full text-center border border-teal-600 text-teal-600 px-4 py-2 rounded-md text-base font-medium hover:bg-teal-50">
                Register
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
