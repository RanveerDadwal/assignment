"use client";

import Link from "next/link";
import { Heart, Bird } from "lucide-react";

import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/data/navLinks";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm">
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-full">
              <Image
                src="/images/logo/nav_logo.png"
                alt="NayePankh Logo"
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="leading-none">
              <h1 className="text-xl font-bold text-blue-700">NayePankh</h1>

              <p className="text-xs font-medium text-slate-500">Foundation</p>
            </div>
          </Link>

          {/* Navigation */}

          <nav className="flex items-center gap-8">
            {navLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative text-sm font-medium text-slate-700 transition-colors duration-200 hover:text-blue-600"
              >
                {item.title}

                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Donate Button */}

          <Button
            className="
            rounded-xl
            bg-amber-400
            px-6
            py-6
            text-sm
            font-semibold
            text-white
            shadow-sm
            transition-all
            duration-300
            hover:scale-105
            hover:bg-amber-500
            hover:shadow-lg
            "
          >
            Donate Now
            <Heart className="ml-2 h-4 w-4" fill="white" />
          </Button>
        </div>
      </Container>
    </header>
  );
}
