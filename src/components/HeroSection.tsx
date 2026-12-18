'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, CheckCircle2, Sparkles, Zap } from 'lucide-react';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.ceil(target / 30));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <span>
      {val}
      {suffix}
    </span>
  );
}

const TRUST_BRANDS = [
  'FinScale Advisors',
  'Aura Botanics',
  'MediCare Plus',
  'BistroCraft',
  'CloudOps Suite',
  'UrbanThread',
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50/80 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Animated Ambient Soft Orbs */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 -left-24 size-96 rounded-full bg-emerald-200/50 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute top-24 -right-24 size-96 rounded-full bg-teal-200/40 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-xs font-bold text-emerald-700 shadow-xs">
            <Sparkles className="size-3.5 text-emerald-600" />
            Creative, Media, Marketing &amp; Technology Agency
          </span>

          <h1 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Transform Your Business Into a{' '}
            <span className="bg-gradient-to-r from-emerald-700 via-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Powerful Digital Brand.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            QUIKBOOM unites video production, creative shoots, performance marketing, and custom web
            &amp; mobile software engineering to help ambitious brands scale faster.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/#plans"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-700 px-7 text-sm font-bold text-white shadow-lg shadow-emerald-700/25 transition hover:scale-[1.02] hover:bg-emerald-800"
            >
              Explore Plans
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/#portfolio"
              className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-7 text-sm font-bold text-slate-800 shadow-xs transition hover:border-emerald-600 hover:text-emerald-700"
            >
              View Our Work
            </Link>
          </div>

          {/* Animated Metrics */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-8 sm:gap-6">
            <div>
              <p className="text-2xl font-black text-slate-900 sm:text-3xl">
                <AnimatedCounter target={180} suffix="+" />
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-500 sm:text-xs">Projects Delivered</p>
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-700 sm:text-3xl">3.5x</p>
              <p className="mt-1 text-[11px] font-medium text-slate-500 sm:text-xs">Average Client ROAS</p>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 sm:text-3xl">
                <AnimatedCounter target={98} suffix="%" />
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-500 sm:text-xs">Client Retention</p>
            </div>
          </div>
        </motion.div>

        {/* Right Animated Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-xl animate-float-slow">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-2xl shadow-emerald-950/10 sm:p-3">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/portfolio-dashboard.png"
                  alt="QUIKBOOM Growth & Technology Command Center"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Floating Badge 1 */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <BarChart3 className="size-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">+240% Qualified Leads</p>
                <p className="text-[11px] text-slate-500">Reels, Ads &amp; CRM Automation</p>
              </div>
            </motion.div>

            {/* Floating Badge 2 */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="mt-3 flex items-center gap-2 rounded-2xl bg-emerald-700 px-4 py-2.5 text-white shadow-xl sm:mt-0 sm:absolute sm:-top-4 sm:-right-4"
            >
              <Zap className="size-4 text-emerald-200" />
              <span className="text-xs font-bold">Next.js + AI Automation</span>
            </motion.div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-600" /> Reels &amp; Video Production
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-600" /> Performance Marketing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-600" /> Custom Web &amp; Mobile Apps
            </span>
          </div>
        </motion.div>
      </div>

      {/* Animated Trusted Brands Marquee */}
      <div className="relative mt-16 border-y border-slate-200/80 bg-slate-50/70 py-5">
        <div className="animate-marquee items-center gap-10 px-4">
          {[...TRUST_BRANDS, ...TRUST_BRANDS, ...TRUST_BRANDS].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-500"
            >
              <span className="size-1.5 rounded-full bg-emerald-600" />
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
