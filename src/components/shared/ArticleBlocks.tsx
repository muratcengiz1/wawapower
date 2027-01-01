import type { ReactNode } from "react";

/**
 * Short answer shown at the top of a blog article.
 */
export function ArticleSummary({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-2xl border border-secondary/20 bg-secondary/5 px-5 py-5 sm:px-6 [&_ul]:mt-3">
      <p className="text-sm font-semibold text-secondary">Kısa cevap</p>
      {children}
    </aside>
  );
}

type ArticleTableProps = {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  note?: ReactNode;
};

/**
 * Comparison table for blog articles. Rows turn into stacked cards on phones.
 */
export function ArticleTable({ caption, head, rows, note }: ArticleTableProps) {
  return (
    <figure className="mt-6">
      <figcaption className="text-sm font-semibold text-slate-900">{caption}</figcaption>
      <table className="mt-3 block w-full text-left text-sm leading-6 text-slate-700 sm:table sm:border-collapse">
        <thead className="sr-only sm:not-sr-only sm:table-header-group">
          <tr>
            {head.map((label) => (
              <th
                key={label}
                scope="col"
                className="border-b-2 border-slate-300 px-3 py-2 align-bottom font-semibold text-slate-900 first:pl-0"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block space-y-3 sm:table-row-group sm:space-y-0">
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:table-row sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0"
            >
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={cellIndex}
                    scope="row"
                    className="block pb-1 font-semibold text-slate-900 sm:table-cell sm:border-b sm:border-slate-200 sm:py-3 sm:pr-3 sm:align-top"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={cellIndex}
                    className="flex justify-between gap-4 py-1 sm:table-cell sm:border-b sm:border-slate-200 sm:px-3 sm:py-3 sm:align-top"
                  >
                    <span aria-hidden="true" className="shrink-0 text-slate-500 sm:hidden">
                      {head[cellIndex]}
                    </span>
                    <span className="text-right sm:text-left">{cell}</span>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {note ? <p className="mt-3 text-sm leading-6 text-slate-500">{note}</p> : null}
    </figure>
  );
}

type ArticleSource = {
  label: string;
  href: string;
  detail: string;
};

/**
 * Lists the official sources behind an article.
 */
export function ArticleSources({
  items,
  children,
}: {
  items: ArticleSource[];
  children?: ReactNode;
}) {
  return (
    <section className="mt-12 border-t border-slate-200 pt-6">
      <h2 className="text-lg font-semibold text-slate-900">Kaynaklar</h2>
      <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-secondary underline underline-offset-4 hover:text-primary"
            >
              {item.label}
            </a>
            <span className="block">{item.detail}</span>
          </li>
        ))}
      </ul>
      {children ? <div className="mt-4 text-sm leading-6 text-slate-500">{children}</div> : null}
    </section>
  );
}
