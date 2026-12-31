import Link from 'next/link';
import Image from 'next/image';
import FormTindakLanjut from './FormTindakLanjut';

function PageHeader() {
  return (
    <header className="bg-white/95 border-b border-[#C08829]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center overflow-hidden shrink-0">
            <Image src="/logo-rs-removebg-preview.png" alt="Logo RSUD Pasirian" width={40} height={40} className="object-contain" />
          </span>
          <span>
            <span className="block font-fraunces font-semibold text-[15px] leading-tight tracking-tight text-[#0B2B24]">RSUD Pasirian</span>
            <span className="block text-[11px] text-[#0B2B24]/60 tracking-[0.04em] font-medium">Lumajang, Jawa Timur</span>
          </span>
        </Link>
        <Link href="/" className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0B2B24]/60 hover:text-[#0B2B24] transition">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><path d="M15 18l-6-6 6-6" /></svg>
          Beranda
        </Link>
      </div>
    </header>
  );
}

// Link lama /tindak-lanjut?gap=... tetap berlaku. Dari chatbot, form yang sama dibuka di dalam percakapan.
export default async function TindakLanjutPage({ searchParams }) {
  const { gap } = await searchParams;

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-[#0B2B24]">
      <PageHeader />
      <main className="max-w-xl mx-auto px-5 sm:px-6 py-10 sm:py-14">
        <FormTindakLanjut gapId={typeof gap === 'string' && gap ? gap : null} />
      </main>
    </div>
  );
}
