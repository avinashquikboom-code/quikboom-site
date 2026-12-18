'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  FileText,
  Globe,
  MessageSquare,
  Palette,
  Search,
  Share2,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { SERVICES } from '@/data/agency-data';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  Share2,
  Search,
  Target,
  Globe,
  Smartphone,
  Palette,
  Sparkles,
  FileText,
  MessageSquare,
  Workflow,
  Code2,
};

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700">
            Our Capabilities
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            End-to-End Digital Marketing &amp; Technology Services
          </h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base">
            Twelve specialized practice areas working together to attract, convert, and retain your
            ideal customers.
          </p>
        </Reveal>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Sparkles;
            return (
              <StaggerItem key={service.slug}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-transform duration-300 group-hover:scale-110 group-hover:bg-emerald-700 group-hover:text-white">
                      <Icon className="size-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900 transition-colors group-hover:text-emerald-700">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.shortDesc}
                  </p>

                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 transition-all group-hover:gap-2.5"
                  >
                    Learn More <ArrowRight className="size-3.5" />
                  </Link>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
