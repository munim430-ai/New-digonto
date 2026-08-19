'use client';

import React, { useState } from 'react';
import { Calculator, DollarSign, Percent, Calendar, Sparkles, Building2, CheckCircle2 } from 'lucide-react';

export const EMICalculator: React.FC = () => {
  const [propertyPrice, setPropertyPrice] = useState<number>(25000000); // 2.5 Crore
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(9.5); // 9.5% average bank loan rate
  const [tenureYears, setTenureYears] = useState<number>(20);

  // EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
  const downPayment = (propertyPrice * downPaymentPercent) / 100;
  const principal = propertyPrice - downPayment;
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  const emi =
    monthlyRate > 0
      ? (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : principal / totalMonths;

  const totalPayable = emi * totalMonths;
  const totalInterest = totalPayable - principal;

  const formatBDT = (num: number) => {
    if (num >= 10000000) {
      return `৳${(num / 10000000).toFixed(2)} Crore`;
    } else if (num >= 100000) {
      return `৳${(num / 100000).toFixed(2)} Lakh`;
    }
    return `৳${Math.round(num).toLocaleString()}`;
  };

  return (
    <section id="calculator" className="py-16 md:py-24 bg-slate-950 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Calculator className="w-4 h-4 text-amber-400" />
            <span>Financial Planning</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Home Loan & <span className="text-amber-400">EMI Calculator</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm font-light">
            Plan your investment effortlessly. Estimate monthly payments and partner with New Diganto for fast-track banking approvals.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Property Price */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Total Property Value</span>
                <span className="text-amber-400 font-bold text-base">{formatBDT(propertyPrice)}</span>
              </div>
              <input
                type="range"
                min={5000000}
                max={100000000}
                step={1000000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>৳50 Lakh</span>
                <span>৳10 Crore</span>
              </div>
            </div>

            {/* Down Payment % */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Down Payment ({downPaymentPercent}%)</span>
                <span className="text-slate-200 font-bold">{formatBDT(downPayment)}</span>
              </div>
              <input
                type="range"
                min={10}
                max={50}
                step={5}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10%</span>
                <span>50%</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Annual Interest Rate</span>
                <span className="text-slate-200 font-bold">{interestRate}% p.a.</span>
              </div>
              <input
                type="range"
                min={6}
                max={15}
                step={0.25}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>6%</span>
                <span>15%</span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Loan Tenure</span>
                <span className="text-slate-200 font-bold">{tenureYears} Years ({totalMonths} Months)</span>
              </div>
              <input
                type="range"
                min={5}
                max={25}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>5 Yrs</span>
                <span>25 Yrs</span>
              </div>
            </div>
          </div>

          {/* Result Column */}
          <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800/90 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs uppercase font-semibold tracking-wider text-slate-400">Estimated Monthly EMI</span>
              <div className="text-3xl sm:text-4xl font-black text-amber-400 mt-1">
                ৳{Math.round(emi).toLocaleString()} <span className="text-sm font-normal text-slate-400">/ mo</span>
              </div>
              <p className="text-[11px] text-slate-400 font-light mt-1">
                Calculated for a net loan amount of <strong className="text-slate-200">{formatBDT(principal)}</strong>.
              </p>
            </div>

            <div className="space-y-3 py-4 border-y border-slate-800/80 text-xs font-medium">
              <div className="flex justify-between">
                <span className="text-slate-400">Principal Amount:</span>
                <span className="text-slate-200 font-bold">{formatBDT(principal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Interest Payable:</span>
                <span className="text-amber-400 font-bold">{formatBDT(totalInterest)}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-slate-800">
                <span className="text-slate-300 font-semibold">Total Amount Payable:</span>
                <span className="text-white font-extrabold">{formatBDT(totalPayable)}</span>
              </div>
            </div>

            <a
              href="https://wa.me/8801711000111?text=Hello%20New%20Diganto,%20I%20would%20like%20to%20get%20home%20loan%20advisory%20for%20a%20property."
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider text-center shadow-lg shadow-amber-500/20 transition-all block"
            >
              Get Banking Loan Advisory
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
