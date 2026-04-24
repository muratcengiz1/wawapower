import { cn } from "@/lib/utils";

/**
 * Renders a reusable comparison table for product listing pages.
 */
export function ComparisonTable({
  title,
  headers,
  rows,
  accent = "primary",
}: {
  title: string;
  headers: string[];
  rows: string[][];
  accent?: "primary" | "accent";
}) {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="text-sm leading-7 text-slate-600">
          Ürün gruplarını hızlıca kıyaslayabilmeniz için temel teknik değerleri bir
          araya getirdik.
        </p>
      </div>
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead
              className={cn(
                accent === "primary" ? "bg-primary/10" : "bg-accent/10"
              )}
            >
              <tr>
                {headers.map((header) => (
                  <th key={header} className="px-5 py-4 font-semibold text-secondary">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t border-slate-100">
                  {row.map((cell, cellIndex) => (
                    <td key={`${rowIndex}-${cellIndex}`} className="px-5 py-4 text-slate-600">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
