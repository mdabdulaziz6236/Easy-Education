"use client";
import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaTwitter,
  FaWallet,
} from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  const linkClass =
    "text-gray-700 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors font-medium";

  return (
    <footer className="bg-gradient-to-b from-gray-100 via-gray-50 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-black text-gray-800 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Info */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <FaWallet className="text-3xl text-indigo-600 dark:text-cyan-400" />
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:from-cyan-400 dark:to-indigo-400">
                Easy Education
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Empowering students with affordable and accessible online
              learning.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-sm font-bold uppercase text-indigo-600 dark:text-indigo-300 tracking-wider mb-4 border-b border-indigo-200 dark:border-indigo-800 pb-1">
              Quick Links
            </h5>
            <nav className="flex flex-col space-y-2">
              <Link href="/items" className={linkClass}>
                Courses
              </Link>
              <Link href="/add-product" className={linkClass}>
                Add Product
              </Link>
              <Link href="/manage-products" className={linkClass}>
                Manage Products
              </Link>
              <Link href="/profile" className={linkClass}>
                Profile
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h5 className="text-sm font-bold uppercase text-indigo-600 dark:text-indigo-300 tracking-wider mb-4 border-b border-indigo-200 dark:border-indigo-800 pb-1">
              Legal
            </h5>
            <nav className="flex flex-col space-y-2">
              <Link href="#" className={linkClass}>
                Terms & Conditions
              </Link>
              <Link href="#" className={linkClass}>
                Privacy Policy
              </Link>
              <Link href="#" className={linkClass}>
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-sm font-bold uppercase text-indigo-600 dark:text-indigo-300 tracking-wider mb-4 border-b border-indigo-200 dark:border-indigo-800 pb-1">
              Contact Us
            </h5>
            <address className="not-italic flex flex-col space-y-2">
              <a href="mailto:support@easyedu.com" className={linkClass}>
                support@easyedu.com
              </a>
              <a href="tel:+880123456789" className={linkClass}>
                (+880) 123-456-789
              </a>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-8 border-t border-gray-300 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600 dark:text-gray-500 text-center md:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-indigo-600 dark:text-cyan-400 font-extrabold">
              Easy Education
            </span>
            . All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            >
              <FaFacebook size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 dark:text-gray-400 hover:text-pink-600 dark:hover:text-cyan-400 transition-colors"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-cyan-400 transition-colors"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
            >
              <FaGithub size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
