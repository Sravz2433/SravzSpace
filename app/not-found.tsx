import Link from "next/link";
import { Mascot } from "@/components/Mascot";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center gap-6 px-6 pt-24 text-center">
      <Mascot size={170} mood="wow" />
      <p className="label text-electric">Error 404</p>
      <h1 className="font-serif text-5xl sm:text-7xl">Pip got <span className="italic text-vermilion">lost</span>.</h1>
      <p className="max-w-md text-mute">That page is off the map. Let&apos;s head back to base camp.</p>
      <Link href="/" className="rounded-full bg-vermilion px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-ivory transition hover:bg-electric hover:text-obsidian">
        Back home
      </Link>
    </section>
  );
}
