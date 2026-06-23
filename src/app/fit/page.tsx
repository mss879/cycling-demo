import { SiteHeader } from "@/components/SiteHeader";
import { FitFlow } from "@/components/fit/FitFlow";

export default function FitPage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader active="fit" />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <FitFlow />
      </main>
    </div>
  );
}
