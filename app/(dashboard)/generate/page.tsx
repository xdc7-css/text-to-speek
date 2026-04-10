import { GenerateSpeechForm } from "@/components/generate/generate-speech-form";
import { SectionHeader } from "@/components/shared/section-header";

export default function GeneratePage() {
  return (
    <main>
      <SectionHeader title="Generate Speech" subtitle="Turn text into natural, branded voice output with advanced controls." />
      <GenerateSpeechForm />
    </main>
  );
}
