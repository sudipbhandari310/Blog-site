"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full absolute top-0 left-0 px-6 py-4 flex justify-between items-center bg-transparent z-50">
      <Link href="/" className="text-2xl font-bold text-green-600">
        The Green Chapter
      </Link>
      <div className="flex gap-6">
        <Link
          href="/blog"
          className="px-4 py-2 border border-white text-white rounded-full hover:bg-white hover:text-green-700 transition-colors"
        >
          About
        </Link>
        <Link
          href="/auth/login"
          className="px-4 py-2 border border-white text-white rounded-full hover:bg-white hover:text-green-700 transition-colors"
        >
          Start Exploring Stories
        </Link>
      </div>
    </nav>
  );
}
