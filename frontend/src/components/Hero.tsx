"use client";

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-green-50 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?fm=webp&w=1200"
          alt="Serene forest pathway"
          fill
          className="object-cover brightness-90"
          priority
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 via-green-800/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-3xl">
        <h1 className="text-6xl font-extrabold tracking-wide mb-6 drop-shadow-lg">
          THE GREEN CHAPTER
        </h1>
        <p className="text-lg md:text-xl mb-10 font-light tracking-wide">
          Where life and nature intertwine through stories
        </p>
        <div className="flex justify-center gap-6">
          <Link
            href="/auth/login"
            className="px-6 py-3 rounded-full bg-white text-green-700 font-medium hover:bg-green-100 transition"
          >
            Login
          </Link>
          <Link
            href="/auth/register"
            className="px-6 py-3 rounded-full bg-green-600 text-white font-medium hover:bg-green-700 transition"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 opacity-80">
        {/* <Image src="/bird.png" alt="Bird" width={80} height={80} /> */}
      </div>
      <div className="absolute bottom-20 right-10 opacity-80">
        {/* <Image src="/book.png" alt="Book" width={100} height={100} /> */}
      </div>
    </section>
  );
}
