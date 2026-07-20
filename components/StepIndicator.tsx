"use client";

import { STEPS, StepId } from "@/types/cv";
import { Check } from "lucide-react";
import { useCVStore } from "@/store/useCVStore";

export default function StepIndicator() {
  const currentStep = useCVStore((s) => s.currentStep);
  const setCurrentStep = useCVStore((s) => s.setCurrentStep);

  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);

  return (
    <nav className="mb-8">
      <ol className="flex w-full items-center">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = step.id === currentStep;

          return (
            <li key={step.id} className="flex flex-1 items-center last:flex-none">
              <button
                type="button"
                onClick={() => setCurrentStep(step.id as StepId)}
                className="flex flex-col items-center gap-2 text-center"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition ${
                    isCompleted
                      ? "border-primary-600 bg-primary-600 text-white"
                      : isCurrent
                      ? "border-primary-600 text-primary-600"
                      : "border-slate-300 text-slate-400"
                  }`}
                >
                  {isCompleted ? <Check size={16} /> : index + 1}
                </span>
                <span
                  className={`hidden text-xs font-medium sm:block ${
                    isCurrent ? "text-primary-700" : "text-slate-500"
                  }`}
                >
                  {step.label}
                </span>
              </button>
              {index < STEPS.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 rounded ${
                    isCompleted ? "bg-primary-600" : "bg-slate-200"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
