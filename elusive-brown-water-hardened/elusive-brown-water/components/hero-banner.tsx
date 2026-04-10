export function HeroBanner() {
  return (
    <header className="poster-frame overflow-hidden rounded-[30px] border-[6px] border-brandDark shadow-poster">
      <div className="border-b-4 border-dashed border-brand px-5 py-8 md:px-10 md:py-12">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.4em] text-brand md:text-sm">
          Frontier Bottle Bulletin
        </p>
        <h1 className="mt-3 text-center font-display text-5xl font-black uppercase tracking-[0.08em] md:text-8xl">
          Wanted
        </h1>
        <div className="mx-auto mt-4 h-px max-w-4xl western-rule" />
        <h2 className="mt-4 text-center font-display text-2xl font-bold uppercase tracking-[0.18em] md:text-4xl">
          Elusive Brown Water
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-6 text-brandDark md:text-base">
          Keep an eye out for these hard-to-find bottles. Compare the shelf price to the posted
          range, check the buy limit, and let me know if you find one in the wild.
        </p>
      </div>

      <div className="grid gap-5 border-t-4 border-dashed border-brand bg-paperDark px-5 py-5 md:grid-cols-3 md:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brandDark">Mission</p>
          <p className="mt-1 text-sm md:text-base">Find good bottles at sane prices.</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brandDark">Rule of the Trail</p>
          <p className="mt-1 text-sm md:text-base">When notes say notify me, send a text before buying.</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brandDark">Use Case</p>
          <p className="mt-1 text-sm md:text-base">Fast phone-friendly lookup while traveling or browsing stores.</p>
        </div>
      </div>
    </header>
  );
}
