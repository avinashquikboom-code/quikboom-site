'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { TECHNOLOGIES } from '@/data/agency-data';

function TechLogo({ name }: { name: string }) {
  switch (name) {
    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <path fill="#47C5FB" d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.37z" />
          <path fill="#00569E" d="M14.314 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.386z" />
          <path fill="#00B5F8" d="M7.857 17.53l3.69-3.69 3.69 3.69-3.69 3.69z" />
        </svg>
      );
    case 'Android':
      return (
        <svg viewBox="0 0 24 24" className="size-6 fill-[#3DDC84]" aria-hidden>
          <path d="M17.523 15.341a.99.99 0 0 1-.99-.99.99.99 0 0 1 .99-.99.99.99 0 0 1 .99.99.99.99 0 0 1-.99.99m-11.046 0a.99.99 0 0 1-.99-.99.99.99 0 0 1 .99-.99.99.99 0 0 1 .99.99.99.99 0 0 1-.99.99m11.404-6.02l1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.13 8.953A12.193 12.193 0 0 0 12 7.835c-1.855 0-3.597.41-5.13 1.118L4.842 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.76h24c-.344-4.102-2.689-7.574-6.119-9.439" />
        </svg>
      );
    case 'iOS':
      return (
        <svg viewBox="0 0 24 24" className="size-6 fill-slate-900" aria-hidden>
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
        </svg>
      );
    case 'Swift':
      return (
        <svg viewBox="0 0 24 24" className="size-6 fill-[#F05138]" aria-hidden>
          <path d="M21.985 16.584c.028.027 1.622 2.061.711 4.499 0 0-.695-1.416-2.852-1.416-1.588 0-2.573 1.564-5.736 1.564-5.174 0-9.658-3.831-12.108-7.437 2.825 2.044 6.533 3.271 9.574 2.771-3.368-2.463-6.404-6.377-8.282-9.866 2.482 2.212 5.654 4.407 8.43 5.622-1.915-2.078-3.68-4.783-4.961-7.416 2.857 2.52 6.017 4.749 8.953 6.269 1.693-3.175.605-6.774.605-6.774 4.407 3.041 6.727 8.151 5.666 12.184z" />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <circle cx="12" cy="12" r="2.1" fill="#06B6D4" />
          <g fill="none" stroke="#06B6D4" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <circle cx="12" cy="12" r="10.5" fill="#0F172A" />
          <path
            fill="#FFFFFF"
            d="M16.9 18.6L9.7 8.3H8.1v7.4h1.3v-5.7l6.4 9.2c.4-.2.8-.4 1.1-.6zM15.9 8.3h-1.3v5.4l1.3 1.9V8.3z"
          />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <path
            fill="#339933"
            d="M12 1.85c-.28 0-.55.07-.79.21L3.39 6.57c-.49.28-.79.8-.79 1.37v9.03c0 .57.3 1.09.79 1.37l7.82 4.51c.24.14.51.21.79.21s.55-.07.79-.21l7.82-4.51c.49-.28.79-.8.79-1.37V7.94c0-.57-.3-1.09-.79-1.37L12.79 2.06a1.58 1.58 0 0 0-.79-.21z"
          />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fontSize="7"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <path
            fill="#3776AB"
            d="M11.91 2C7.44 2 7.72 3.94 7.72 3.94l.01 2.01h4.27v.6H6.03S3.2 6.23 3.2 10.67c0 4.44 2.47 4.28 2.47 4.28h1.48v-2.06s-.08-2.47 2.43-2.47h4.18s2.35.04 2.35-2.27V4.33S16.47 2 11.91 2zm-2.3 1.34a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"
          />
          <path
            fill="#FFD43B"
            d="M12.09 22c4.47 0 4.19-1.94 4.19-1.94l-.01-2.01h-4.27v-.6h5.97s2.83.32 2.83-4.12c0-4.44-2.47-4.28-2.47-4.28h-1.48v2.06s.08 2.47-2.43 2.47h-4.18s-2.35-.04-2.35 2.27v3.82S7.53 22 12.09 22zm2.3-1.34a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"
          />
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <ellipse cx="12" cy="6" rx="8" ry="3" fill="#00758F" />
          <path
            fill="#00758F"
            d="M4 6v4.5c0 1.66 3.58 3 8 3s8-1.34 8-3V6c0 1.66-3.58 3-8 3S4 7.66 4 6z"
            opacity="0.85"
          />
          <path
            fill="#F29111"
            d="M4 12.5V17c0 1.66 3.58 3 8 3s8-1.34 8-3v-4.5c0 1.66-3.58 3-8 3s-8-1.34-8-3z"
          />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <path
            fill="#336791"
            d="M12 2C7.03 2 3 5.58 3 10c0 3.04 1.9 5.68 4.7 7.03L7 22l3.6-1.8c.46.07.93.1 1.4.1 4.97 0 9-3.58 9-8s-4.03-8.3-9-8.3z"
          />
          <circle cx="9.2" cy="9.8" r="1.2" fill="#FFFFFF" />
          <circle cx="14.8" cy="9.8" r="1.2" fill="#FFFFFF" />
          <path stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" fill="none" d="M12 12v5" />
        </svg>
      );
    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <text
            x="12"
            y="12"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="900"
            fill="#232F3E"
            fontFamily="sans-serif"
          >
            AWS
          </text>
          <path
            fill="none"
            stroke="#FF9900"
            strokeWidth="2"
            strokeLinecap="round"
            d="M4.5 16.5c4.5 3 10.5 3 15 0"
          />
          <path fill="#FF9900" d="M18.5 14.5l2.5 1.7-2.2 2.1z" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className="size-6 fill-[#2496ED]" aria-hidden>
          <path d="M13.98 11.08h2.12v-2.08h-2.12v2.08zm-2.9 0h2.12v-2.08h-2.12v2.08zm-2.91 0h2.12v-2.08H8.17v2.08zm-2.9 0h2.12v-2.08H5.27v2.08zm2.9-2.83h2.12V6.17H8.17v2.08zm2.91 0h2.12V6.17h-2.12v2.08zm2.9 0h2.12V6.17h-2.12v2.08zm-2.9-2.83h2.12V3.33h-2.12v2.09zm11.27 5.75c-.46-.31-1.52-.42-2.34-.26-.1-.76-.53-1.43-1.32-2.03l-.45-.31-.31.45c-.39.59-.51 1.57-.08 2.28-.35.19-.94.45-1.76.43H2.28l-.06.45c-.14 1.51.14 3.01.95 4.21 1.15 1.7 2.86 2.57 5.1 2.57 4.85 0 8.44-2.24 10.12-6.31.66.01 2.09 0 2.82-1.4.05-.09.16-.36.22-.49l-.38-.59z" />
        </svg>
      );
    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
          <path fill="#FFA000" d="M4.5 18.2L7.3 3.4c.1-.6.9-.7 1.2-.2l2.7 5.1 5.6-3.9c.5-.3 1.1 0 1.2.6l1.5 13.2-7.5 4.3-7.5-4.3z" />
          <path fill="#FFCA28" d="M4.5 18.2l11.2-10.7c.4-.4 1-.2 1.1.3l2.7 10.4-7.5 4.3-7.5-4.3z" />
        </svg>
      );
    default:
      return <Code2 className="size-6 text-emerald-700" />;
  }
}

export function TechnologiesSection() {
  return (
    <section className="bg-slate-50/80 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700">
            Technology Stack
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Modern Technologies Powering Your Digital Products
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {TECHNOLOGIES.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center shadow-xs transition hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex size-12 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 transition-transform duration-200 group-hover:scale-110">
                <TechLogo name={tech.name} />
              </div>
              <p className="mt-3 text-sm font-bold text-slate-900">{tech.name}</p>
              <span className="mt-0.5 text-[11px] font-medium text-slate-500">{tech.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
