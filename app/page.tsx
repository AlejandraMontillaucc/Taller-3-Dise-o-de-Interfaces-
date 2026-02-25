"use client";

import Image from "next/image";
import { Check, CheckCircle, Lock, Grid } from "lucide-react";

export default function Home() {
  const steps = [
    { label: "Card Details", status: "completed", icon: <CheckCircle size={20} /> },
    { label: "Form Review", status: "completed", icon: <CheckCircle size={20} /> },
    { label: "Authenticate OTP", status: "in-progress", icon: <Lock size={20} /> },
    { label: "Create Code", status: "pending", icon: <Grid size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-10 font-sans">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-12 gap-6 md:gap-8">

        {/* SIDEBAR */}
        <aside className="col-span-12 md:col-span-3 bg-white rounded-3xl shadow-lg border border-gray-100 p-6 md:p-10 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-indigo-600 mb-10 md:mb-14">Financy</h1>
            <div className="space-y-8 md:space-y-12">
              <SidebarStep step="STEP 1" title="Basic Details" completed />
              <SidebarStep step="STEP 2" title="Company Details" completed />
              <SidebarStep step="STEP 3" title="Subscription Plan" active />
              <SidebarStep step="STEP 4" title="Payment Details" />
            </div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 md:p-5 mt-6 md:mt-0">
            <p className="text-sm text-gray-500">Having troubles?</p>
            <button className="text-indigo-600 font-semibold text-sm mt-1">Contact us</button>
          </div>
        </aside>

        {/* MAIN */}
        <main className="col-span-12 md:col-span-5 flex flex-col gap-6 md:gap-8">

          {/* StepProgress */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex justify-between items-center select-none">
            {steps.map((step, index) => (
              <div key={index} className="flex-1 flex flex-col items-center relative">
                
                {/* Icon */}
                <div
                  className={`flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border-2 z-10
                    ${
                      step.status === "completed"
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : step.status === "in-progress"
                        ? "bg-white border-indigo-600 text-indigo-600"
                        : "bg-gray-100 border-gray-300 text-gray-400"
                    }`}
                >
                  {step.icon}
                </div>

                {/* Label */}
                <div className="mt-2 text-center">
                  <span className="text-[9px] md:text-xs text-gray-400 uppercase tracking-wide">{`STEP ${index + 1}`}</span>
                  <p className={`font-semibold text-sm md:text-base ${
                    step.status === "completed"
                      ? "text-gray-700"
                      : step.status === "in-progress"
                      ? "text-indigo-600"
                      : "text-gray-400"
                  }`}>
                    {step.label}
                  </p>
                </div>

                {/* Connector line */}
                {index !== steps.length - 1 && (
                  <div className={`absolute top-5 left-1/2 w-full h-1 -translate-x-1/2 z-0
                    ${step.status === "completed"
                      ? "bg-emerald-500"
                      : step.status === "in-progress"
                      ? "bg-indigo-600"
                      : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Gradient Card */}
          <div className="rounded-3xl p-6 md:p-8 bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-500 text-white shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-lg">Card Details</h3>
              <span className="bg-emerald-400 text-xs px-4 py-1 rounded-full font-medium">Completed</span>
            </div>
            <div className="mt-4 md:mt-6">
              <h4 className="font-semibold text-base">Form Review</h4>
              <p className="text-sm opacity-90 mt-2 leading-relaxed">
                Application and forms will go through a step by step review process.
              </p>
            </div>
          </div>

          {/* Review */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
            <h3 className="font-semibold text-lg mb-3">Application Review</h3>
            <p className="text-sm text-gray-500 mb-6">
              Application and forms will go through a step by step review process.
            </p>
            <div className="bg-indigo-600 rounded-2xl p-4 md:p-6 text-white">
              <p className="text-xs uppercase tracking-wider opacity-70">Time Remaining</p>
              <p className="text-2xl font-bold mt-1">48 hours</p>
              <div className="mt-3 md:mt-4 h-2 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </main>

        {/* PAYMENT */}
        <section className="col-span-12 md:col-span-4 bg-white rounded-3xl border border-gray-100 shadow-lg p-6 md:p-10">
          <h3 className="text-xl font-semibold mb-6 md:mb-8">Payment Details</h3>
          <div className="space-y-4 md:space-y-5">
            <Input placeholder="Cardholder Name" />
            <div className="relative">
              <Input placeholder="Card Number" />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
                <Image src="/logos/visa.svg" alt="Visa" width={32} height={20} />
                <Image src="/logos/mastercard.svg" alt="Mastercard" width={32} height={20} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Expiry Date" />
              <Input placeholder="CVV" />
            </div>
            <Input placeholder="Street Address" />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="City" />
              <Input placeholder="State" />
            </div>
            <div className="flex justify-between pt-4 md:pt-6">
              <button className="px-6 py-3 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-100 transition">Previous</button>
              <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium shadow-md hover:bg-indigo-700 transition">Next →</button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

/* COMPONENTES AUXILIARES */

function SidebarStep({ step, title, completed, active }: any) {
  return (
    <div className="flex gap-3 md:gap-4">
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition
        ${
          completed
            ? "bg-emerald-500 border-emerald-500 text-white"
            : active
            ? "border-indigo-600 text-indigo-600"
            : "border-gray-300 text-gray-400"
        }`}
      >
        {completed && <Check size={16} />}
      </div>
      <div>
        <p className="text-[9px] md:text-xs text-gray-400 tracking-wide">{step}</p>
        <p className="font-medium text-gray-700 text-sm md:text-base">{title}</p>
      </div>
    </div>
  );
}

function Input({ placeholder }: any) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-xl border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm md:text-base"
    />
  );
}