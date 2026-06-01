import { referenceStats } from "@/data/site";

/**
 * Displays the dark reference statistics banner on the home page.
 */
export function ReferenceBanner() {
  return (
    <section className="py-16">
      <div className="section-shell">
        <div className="overflow-hidden rounded-[2.5rem] bg-secondary px-6 py-10 text-white shadow-[0_30px_80px_-35px_rgba(45,101,169,0.55)] sm:px-10 sm:py-12">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {referenceStats.map((stat) => (
              <div key={stat.label} className="border-l border-white/10 pl-5 first:border-l-0 first:pl-0">
                <p className="text-4xl font-bold tracking-tight text-primary">{stat.value}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.22em] text-white/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
