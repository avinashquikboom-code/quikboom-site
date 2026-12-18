'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Check, CheckCircle2, Loader2, RefreshCw, Sparkles } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

interface WebsitePlan {
  id: number;
  name: string;
  code: string;
  subtitle?: string;
  description?: string | null;
  monthlyPrice: number;
  quarterlyPrice?: number | null;
  halfYearlyPrice?: number | null;
  yearlyPrice: number;
  features?: string[] | null;
  isDefaultWebsite?: boolean;
  isRecommended?: boolean;
}

type BillingCycle = 'monthly' | 'quarterly' | 'halfYearly' | 'yearly';

const CYCLE_LABELS: Record<BillingCycle, { label: string; suffix: string }> = {
  monthly: { label: 'Monthly', suffix: '/mo' },
  quarterly: { label: 'Quarterly', suffix: '/qtr' },
  halfYearly: { label: 'Half-Yearly', suffix: '/6mo' },
  yearly: { label: 'Yearly', suffix: '/yr' },
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.qbapp.online/api/v1';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

function formatINR(amount: number) {
  return `₹${inrFormatter.format(Math.round(amount))}`;
}

function getPlanPrice(plan: WebsitePlan, cycle: BillingCycle): number {
  switch (cycle) {
    case 'quarterly':
      return plan.quarterlyPrice ?? plan.monthlyPrice * 3;
    case 'halfYearly':
      return plan.halfYearlyPrice ?? plan.monthlyPrice * 6;
    case 'yearly':
      return plan.yearlyPrice;
    case 'monthly':
    default:
      return plan.monthlyPrice;
  }
}

export function PlansSection() {
  const [plans, setPlans] = useState<WebsitePlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cycle, setCycle] = useState<BillingCycle>('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);

  const loadPlans = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const base = API_BASE.replace(/\/$/, '');
      const res = await fetch(`${base}/website/plans`, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Failed to load plans (HTTP ${res.status})`);
      }
      const raw = await res.json();
      const list: WebsitePlan[] = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.data)
          ? raw.data
          : [];
      setPlans(list);
      const defaultPlan =
        list.find((p) => p.isDefaultWebsite) ??
        list.find((p) => p.isRecommended) ??
        list[0];
      if (defaultPlan) {
        setSelectedPlanId((prev) =>
          prev && list.some((p) => p.id === prev) ? prev : defaultPlan.id,
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load plans right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlans();
  }, [loadPlans]);

  const handleSelectPlan = (plan: WebsitePlan) => {
    setSelectedPlanId(plan.id);
    window.dispatchEvent(
      new CustomEvent('quikboom:select-plan', {
        detail: {
          planId: plan.id,
          planName: plan.name,
          cycle: CYCLE_LABELS[cycle].label,
        },
      }),
    );
  };

  const handleChoosePlan = (plan: WebsitePlan) => {
    handleSelectPlan(plan);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="plans" className="bg-slate-50/80 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Sparkles className="size-3.5" />
            Subscription Plans
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Growth &amp; Technology Plans
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Select a plan to get started. Transparent pricing with full creative, marketing, and
            technology execution.
          </p>

          {/* Billing Cycle Selector */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-slate-200 bg-white p-1.5 shadow-xs">
            {(Object.keys(CYCLE_LABELS) as BillingCycle[]).map((key) => {
              const active = cycle === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCycle(key)}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold transition sm:px-4 ${
                    active
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700'
                  }`}
                >
                  {CYCLE_LABELS[key].label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {loading ? (
          <div className="mt-12 flex flex-col items-center justify-center py-16 text-slate-500">
            <Loader2 className="size-8 animate-spin text-emerald-600" />
            <p className="mt-3 text-sm font-medium">Loading plans...</p>
          </div>
        ) : null}

        {!loading && error ? (
          <div className="mx-auto mt-12 max-w-md rounded-2xl border border-rose-200 bg-white p-6 text-center shadow-sm">
            <p className="text-sm font-semibold text-rose-700">{error}</p>
            <button
              type="button"
              onClick={loadPlans}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800"
            >
              <RefreshCw className="size-3.5" />
              Retry
            </button>
          </div>
        ) : null}

        {!loading && !error && plans.length === 0 ? (
          <div className="mx-auto mt-12 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-600">
              No plans are currently published on the website. Contact our team for a custom quote.
            </p>
          </div>
        ) : null}

        {!loading && !error && plans.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan, idx) => {
              const isSelected = selectedPlanId === plan.id;
              const price = getPlanPrice(plan, cycle);
              const features = Array.isArray(plan.features) ? plan.features : [];

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectPlan(plan)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectPlan(plan);
                    }
                  }}
                  className={`relative flex cursor-pointer flex-col rounded-3xl border p-6 transition-all duration-200 sm:p-7 ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/40 shadow-xl shadow-emerald-900/10 ring-2 ring-emerald-500/25'
                      : 'border-slate-200 bg-white shadow-sm hover:border-emerald-300 hover:shadow-md'
                  }`}
                >
                  {/* Selected Checkmark Indicator */}
                  <div
                    aria-hidden
                    className={`absolute top-5 right-5 flex size-7 items-center justify-center rounded-full transition-all duration-200 ${
                      isSelected
                        ? 'scale-100 bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                        : 'scale-90 border border-slate-200 bg-slate-50 text-transparent'
                    }`}
                  >
                    <Check className="size-4 stroke-[3]" />
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2 pr-10">
                    {plan.isDefaultWebsite ? (
                      <span className="rounded-full bg-emerald-700 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        Recommended
                      </span>
                    ) : null}
                    {plan.subtitle ? (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                        {plan.subtitle}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-slate-900">{plan.name}</h3>
                  {plan.description ? (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {plan.description}
                    </p>
                  ) : null}

                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-slate-200/80 pb-6">
                    <span className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                      {formatINR(price)}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {CYCLE_LABELS[cycle].suffix}
                    </span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChoosePlan(plan);
                    }}
                    className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-xl px-5 text-sm font-bold transition ${
                      isSelected
                        ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/20 hover:bg-emerald-800'
                        : 'bg-slate-900 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {isSelected ? 'Selected — Proceed to Enquiry' : 'Select Plan'}
                  </button>
                </motion.div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
