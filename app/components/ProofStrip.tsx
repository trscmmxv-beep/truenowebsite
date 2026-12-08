type Stat = { value: string; label: string };

// Carbon band, four numerals in thunder, a red tick above each.
export function ProofStrip({ stats, caption }: { stats: Stat[]; caption: string }) {
  return (
    <section className="bg-carbon px-6 py-12 md:py-16">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border-t-2 border-red pt-4">
            <p className="font-display text-5xl font-extrabold leading-none text-thunder sm:text-6xl lg:text-7xl">
              {stat.value}
            </p>
            <p className="mt-2 text-[0.9375rem] text-white/80">{stat.label}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-[1200px] text-sm text-white/50">{caption}</p>
    </section>
  );
}
