"use client";

import { downloadCsv } from "./review";

type Task = {
  group: string;
  id: string;
  name: string;
  need: string;
};

export default function PhotoTasks({ rows }: { rows: Task[] }) {
  function download() {
    downloadCsv("Premier-photo-checklist.csv", [
      ["Department", "Store reference", "Product", "What to check", "Factory model", "Finish", "Dealer asset"],
      ...rows.map(row => [row.group, row.id, row.name, row.need, "", "", ""]),
    ]);
  }

  function print() {
    document.querySelector<HTMLDetailsElement>("#photo-list")?.setAttribute("open", "");
    window.print();
  }

  return (
    <section className="my-6 rounded-xl bg-stone-100 p-4">
      <style>{`@media print {
        body > :not(main), main > :not(section), button, summary { display: none !important; }
        tr { break-inside: avoid; }
        table { font-size: 10pt; }
      }`}</style>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold">Missing photo checklist</h2>
        <div className="flex gap-4 text-sm font-semibold">
          <button className="min-h-11 underline" onClick={print}>Print</button>
          <button className="min-h-11 underline" onClick={download}>Download checklist</button>
        </div>
      </div>
      <details id="photo-list">
        <summary className="cursor-pointer text-sm">View {rows.length} items</summary>
        <table className="mt-3 w-full table-fixed text-left text-sm">
          <thead>
            <tr><th>Reference</th><th>Item</th><th>What to check</th></tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.group + row.id} className="border-t border-stone-300 align-top break-words">
                <td className="py-3 pr-2">{row.group}<br /><strong>{row.id}</strong></td>
                <td className="py-3 pr-2">{row.name}</td>
                <td className="py-3">{row.need}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
