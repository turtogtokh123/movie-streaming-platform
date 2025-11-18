'use client';

import Link from 'next/link';
import { FiGithub, FiTwitter, FiFacebook } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-gray-800 mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">MovieFlix</h3>
            <p className="text-gray-400 text-sm">
              Your ultimate destination for streaming the best movies online.
              Watch anytime, anywhere.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-md font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/movies" className="hover:text-primary transition">
                  Browse Movies
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-primary transition">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-md font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-primary transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-md font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition text-xl"
              >
                <FiFacebook />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition text-xl"
              >
                <FiTwitter />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition text-xl"
              >
                <FiGithub />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2024 MovieFlix. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
