"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-black/80 text-white fixed top-0 w-full z-50 backdrop-blur">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-2xl font-bold text-red-500">
          MovieApp
        </Link>
        <nav className="space-x-4 text-sm">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}
