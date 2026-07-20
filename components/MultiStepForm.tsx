"use client";

import { useCVStore } from "@/store/useCVStore";
import { STEPS, StepId } from "@/types/cv";
import StepIndicator from "@/components/StepIndicator";
import PersonalInfoStep from "@/components/steps/PersonalInfoStep";
import ExperienceStep from "@/components/steps/ExperienceStep";
import EducationStep from "@/components/steps/EducationStep";
import SkillsStep from "@/components/steps/SkillsStep";
import PreviewExportStep from "@/components/steps/PreviewExportStep";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

const stepComponents: Record<StepId, React.ComponentType> = {
  personal: PersonalInfoStep,
  experience: ExperienceStep,
  education: EducationStep,
  skills: SkillsStep,
  preview: PreviewExportStep,
};

export default function MultiStepForm() {
  const currentStep = useCVStore((s) => s.currentStep);
  const setCurrentStep = useCVStore((s) => s.setCurrentStep);
  const resetAll = useCVStore((s) => s.resetAll);

  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === STEPS.length - 1;

  const StepComponent = stepComponents[currentStep];

  const goNext = () => {
    if (!isLast) setCurrentStep(STEPS[currentIndex + 1].id);
  };

  const goPrev = () => {
    if (!isFirst) setCurrentStep(STEPS[currentIndex - 1].id);
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <StepIndicator />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <StepComponent />

        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => {
              if (confirm("Réinitialiser tout le formulaire ?")) resetAll();
            }}
            className="btn-secondary"
          >
            <RotateCcw size={16} /> Réinitialiser
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={isFirst}
              className="btn-secondary"
            >
              <ArrowLeft size={16} /> Précédent
            </button>
            {!isLast && (
              <button type="button" onClick={goNext} className="btn-primary">
                Suivant <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
