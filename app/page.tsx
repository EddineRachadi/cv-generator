import MultiStepForm from "@/components/MultiStepForm";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-10 sm:py-14">
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          CV Generator
        </h1>
        <p className="mt-2 text-slate-500">
          Créez un CV professionnel en quelques minutes et exportez-le en PDF.
        </p>
        <p className="mt-3 inline-flex rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-sm font-medium text-primary-700">
          Publié en juin 2024
        </p>
      </div>
      <MultiStepForm />
    </main>
  );
}
