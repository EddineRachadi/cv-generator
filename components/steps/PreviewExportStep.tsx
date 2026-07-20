"use client";

import dynamic from "next/dynamic";
import { useCVStore } from "@/store/useCVStore";
import CVPreview from "@/components/CVPreview";
import CVPdfDocument from "@/components/CVPdfDocument";
import { Download, Loader2 } from "lucide-react";

// PDFDownloadLink dépend d'APIs navigateur -> on désactive le SSR
const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  {
    ssr: false,
    loading: () => (
      <button disabled className="btn-primary">
        <Loader2 className="animate-spin" size={16} /> Préparation du PDF...
      </button>
    ),
  }
);

export default function PreviewExportStep() {
  const data = useCVStore((s) => s.data);
  const fileName = `CV-${data.personalInfo.fullName || "sans-nom"}.pdf`.replace(
    /\s+/g,
    "-"
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Aperçu &amp; Export
          </h2>
          <p className="text-sm text-slate-500">
            Vérifiez votre CV puis téléchargez-le en PDF.
          </p>
        </div>

        <PDFDownloadLinkWrapper fileName={fileName} data={data} />
      </div>

      <div className="overflow-auto rounded-xl bg-slate-100 p-4">
        <CVPreview />
      </div>
    </div>
  );
}

function PDFDownloadLinkWrapper({
  fileName,
  data,
}: {
  fileName: string;
  data: ReturnType<typeof useCVStore.getState>["data"];
}) {
  return (
    <PDFDownloadLink
      document={<CVPdfDocument data={data} />}
      fileName={fileName}
    >
      {({ loading }: { loading: boolean }) => (
        <button className="btn-primary" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={16} /> Génération...
            </>
          ) : (
            <>
              <Download size={16} /> Télécharger en PDF
            </>
          )}
        </button>
      )}
    </PDFDownloadLink>
  );
}
