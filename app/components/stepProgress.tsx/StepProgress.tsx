"use client";

import { CheckCircle, Lock, Grid, FileText } from "lucide-react";

type StepStatus = "completed" | "in-progress" | "pending";

interface Step {
  label: string;
  status: StepStatus;
  icon: React.ReactNode;
}

const steps: Step[] = [
  { label: "Card Details", status: "completed", icon: <CheckCircle size={20} /> },
  { label: "Form Review", status: "completed", icon: <CheckCircle size={20} /> },
  { label: "Authenticate OTP", status: "in-progress", icon: <Lock size={20} /> },
  { label: "Create Code", status: "pending", icon: <Grid size={20} /> },
  { label: "Finish", status: "pending", icon: <FileText size={20} /> },
];

export default function StepProgress() {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex justify-between items-center select-none">
      {steps.map((step, index) => (
        <div key={index} className="flex-1 flex items-center relative">
          {/* Icon */}
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full border-2 z-10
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
          <div className="flex flex-col items-center absolute top-12 left-1/2 transform -translate-x-1/2 w-24 md:w-32 text-center">
            <span className="text-xs text-gray-400 uppercase tracking-wide">{`STEP ${index + 1}`}</span>
            <span
              className={`font-semibold text-sm ${
                step.status === "completed"
                  ? "text-gray-700"
                  : step.status === "in-progress"
                  ? "text-indigo-600"
                  : "text-gray-400"
              }`}
            >
              {step.label}
            </span>
          </div>

          {/* Connector Line */}
          {index !== steps.length - 1 && (
            <div
              className={`absolute top-5 left-1/2 w-full h-1 -translate-x-1/2 z-0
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
  );
}