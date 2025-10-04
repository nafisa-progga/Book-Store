import React from 'react';

/**
 * Global Footer Component
 */
const Footer = () => (
  <footer className="bg-gray-800 mt-12 py-10 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8 mb-8">
        
        {/* Company Info */}
        <div>
          <h4 className="text-lg font-bold text-indigo-400 mb-4">BookMart</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Careers</a></li>
            <li><a href="#" className="hover:text-white transition">Blog</a></li>
          </ul>
        </div>
        
        {/* Customer Service */}
        <div>
          <h4 className="text-lg font-bold text-indigo-400 mb-4">Help & Support</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition">Shipping Info</a></li>
            <li><a href="#" className="hover:text-white transition">Returns Policy</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-lg font-bold text-indigo-400 mb-4">Legal</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition">Cookie Preferences</a></li>
          </ul>
        </div>

        {/* Newsletter/Social */}
        <div>
          <h4 className="text-lg font-bold text-indigo-400 mb-4">Stay Connected</h4>
          <p className="text-sm text-gray-400 mb-3">Sign up for our newsletter to get the latest deals.</p>
          <div className="flex space-x-2">
            {/* Social Icons Placeholder */}
            <div className="h-8 w-8 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-indigo-600 cursor-pointer">F</div>
            <div className="h-8 w-8 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-indigo-600 cursor-pointer">X</div>
            <div className="h-8 w-8 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-indigo-600 cursor-pointer">I</div>
          </div>
        </div>
        
      </div>

      {/* Copyright */}
      <div className="text-center">
        <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} BookMart. All rights reserved. Designed with Tailwind CSS.</p>
      </div>

    </div>
  </footer>
);

export default Footer;
