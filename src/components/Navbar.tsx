'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { AGENCY_BRAND, SERVICES } from '@/data/agency-data';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-b border-slate-100 bg-white/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="inline-flex items-center transition hover:opacity-90">
          <Image
            src="/quikboom-logo.png"
            alt={AGENCY_BRAND.name}
            width={144}
            height={82}
            className="h-11 w-auto object-contain sm:h-12"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 xl:gap-7 lg:flex" aria-label="Main Navigation">
          <Link href="/#home" className="text-sm font-semibold text-slate-700 transition hover:text-emerald-700">
            Home
          </Link>
          <Link href="/#about" className="text-sm font-semibold text-slate-700 transition hover:text-emerald-700">
            About Us
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-slate-700 transition hover:text-emerald-700"
            >
              Services
              <ChevronDown className={`size-4 transition-transform ${servicesOpen ? 'rotate-180 text-emerald-700' : ''}`} />
            </button>
            <AnimatePresence>
              {servicesOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-1/2 z-50 w-[540px] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl"
                >
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="rounded-xl px-3 py-2 text-left transition hover:bg-emerald-50"
                      >
                        <p className="text-xs font-bold text-slate-900">{s.title}</p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">{s.shortDesc}</p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <Link href="/#portfolio" className="text-sm font-semibold text-slate-700 transition hover:text-emerald-700">
            Portfolio
          </Link>
          <Link href="/#plans" className="text-sm font-semibold text-slate-700 transition hover:text-emerald-700">
            Plans
          </Link>
          <Link href="/#team" className="text-sm font-semibold text-slate-700 transition hover:text-emerald-700">
            Our Team
          </Link>
          <Link href="/#contact" className="text-sm font-semibold text-slate-700 transition hover:text-emerald-700">
            Contact Us
          </Link>
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-700 sm:inline-flex"
          >
            Start a Project
            <ArrowRight className="size-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-200 bg-white px-4 lg:hidden"
          >
            <div className="flex flex-col space-y-1 py-4">
              {[
                ['Home', '/#home'],
                ['About Us', '/#about'],
                ['Services', '/#services'],
                ['Portfolio', '/#portfolio'],
                ['Plans', '/#plans'],
                ['Our Team', '/#team'],
                ['Blog', '/#blog'],
                ['Contact Us', '/#contact'],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 text-sm font-bold text-white"
              >
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
