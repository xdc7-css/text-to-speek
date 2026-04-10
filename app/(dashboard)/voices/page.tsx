import { UploadDropzone } from "@/components/voices/upload-dropzone";
import { RecordVoiceCard } from "@/components/voices/record-voice-card";
import { VoiceCard } from "@/components/voices/voice-card";
import { SectionHeader } from "@/components/shared/section-header";
import { demoVoices } from "@/server/demo-data";

export default function VoicesPage() {
  return (
    <main>
      <SectionHeader title="Voices" subtitle="Create and manage your custom cloned voices." />
      <section className="grid gap-4 lg:grid-cols-2">
        <UploadDropzone />
        <RecordVoiceCard />
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{demoVoices.map((voice) => <VoiceCard key={voice.id} voice={voice} />)}</section>
    </main>
  );
}
