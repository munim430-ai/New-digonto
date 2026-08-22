"use client";

import { useMemo, useState } from "react";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";

function formatBDT(n: number): string {
  if (n >= 1e7) {
    return `৳${(n / 1e7).toFixed(2)} Crore`;
  }
  if (n >= 1e5) {
    return `৳${(n / 1e5).toFixed(2)} Lakh`;
  }
  return `৳${Math.round(n).toLocaleString("en-US")}`;
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-semibold text-forest-dark">
        <span>{label}</span>
        <span>{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-golden"
      />
    </div>
  );
}

export function EmiCalculator() {
  const [propertyValue, setPropertyValue] = useState(25000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(9.5);
  const [tenureYears, setTenureYears] = useState(20);

  const { principal, totalInterest, totalPayable, monthlyEmi } = useMemo(() => {
    const principal = propertyValue * (1 - downPaymentPercent / 100);
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;
    if (r === 0) {
      return {
        principal,
        totalInterest: 0,
        totalPayable: principal,
        monthlyEmi: principal / n,
      };
    }
    const monthlyEmi =
      (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return {
      principal,
      totalInterest: monthlyEmi * n - principal,
      totalPayable: monthlyEmi * n,
      monthlyEmi,
    };
  }, [propertyValue, downPaymentPercent, interestRate, tenureYears]);

  return (
    <Section id="emi" className="bg-sand py-24 md:py-40">
      <Container className="max-w-5xl">
        <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">
          Financial Planning
        </p>
        <DisplayHeading className="mt-4 text-4xl text-forest-dark md:text-7xl">
          Home Loan &amp; EMI Calculator
        </DisplayHeading>
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <SliderField
              label="Property Value"
              value={propertyValue}
              min={5000000}
              max={100000000}
              step={1000000}
              display={formatBDT(propertyValue)}
              onChange={setPropertyValue}
            />
            <SliderField
              label="Down Payment"
              value={downPaymentPercent}
              min={10}
              max={50}
              step={5}
              display={`${downPaymentPercent}%`}
              onChange={setDownPaymentPercent}
            />
            <SliderField
              label="Interest Rate"
              value={interestRate}
              min={6}
              max={15}
              step={0.25}
              display={`${interestRate}%`}
              onChange={setInterestRate}
            />
            <SliderField
              label="Tenure"
              value={tenureYears}
              min={5}
              max={25}
              step={1}
              display={`${tenureYears} years`}
              onChange={setTenureYears}
            />
          </div>
          <div className="rounded-2xl border border-forest-dark/10 bg-cream p-8 lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">
              Estimated Monthly EMI
            </p>
            <p className="mt-4 font-display text-5xl leading-tight text-golden">
              ৳{Math.round(monthlyEmi).toLocaleString("en-US")}{" "}
              <span className="text-2xl">/ mo</span>
            </p>
            <div className="mt-6 space-y-2 border-t border-forest-dark/10 pt-4 text-xs">
              <div className="flex items-center justify-between text-forest-dark/70">
                <span>Principal</span>
                <span className="font-semibold text-forest-dark">
                  {formatBDT(principal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-forest-dark/70">
                <span>Total interest</span>
                <span className="font-semibold text-forest-dark">
                  {formatBDT(totalInterest)}
                </span>
              </div>
              <div className="flex items-center justify-between text-forest-dark/70">
                <span>Total payable</span>
                <span className="font-semibold text-forest-dark">
                  {formatBDT(totalPayable)}
                </span>
              </div>
            </div>
            <PillButton
              label="Get banking loan advisory"
              variant="solid"
              className="mt-8 w-full"
              href="https://wa.me/8801941911517?text=Hello%20New%20Diganto,%20I%20would%20like%20home%20loan%20advisory%20for%20a%20property."
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
