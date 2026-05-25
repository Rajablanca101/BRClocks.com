import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white px-6 py-safe">
      <div className="text-center space-y-6 w-full">
        <div className="w-[98vw] sm:w-[86vw] md:w-[62vw] lg:w-[47vw] mx-auto">
          <Image
            src="/Stamp.png"
            alt="Betsy Ross Clocks logo"
            width={0}
            height={0}
            sizes="(max-width: 640px) 98vw, (max-width: 768px) 86vw, (max-width: 1024px) 62vw, 47vw"
            className="w-full h-auto"
            priority
            unoptimized
          />
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Coming Soon</h1>
        <p className="text-base sm:text-lg text-neutral-400">A series of wall clocks.</p>
      </div>
    </main>
  );
}
