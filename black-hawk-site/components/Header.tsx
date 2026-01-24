"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-earth-green-700">
              BLACK HAWK
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-earth-green-600 transition-colors font-medium"
            >
              ホーム
            </Link>
            <Link
              href="/story"
              className="text-gray-700 hover:text-earth-green-600 transition-colors font-medium"
            >
              ブランドストーリー
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-earth-green-600 transition-colors font-medium"
            >
              製品ラインナップ
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="メニュー"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-earth-green-600 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                ホーム
              </Link>
              <Link
                href="/story"
                className="text-gray-700 hover:text-earth-green-600 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                ブランドストーリー
              </Link>
              <Link
                href="/products"
                className="text-gray-700 hover:text-earth-green-600 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                製品ラインナップ
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
