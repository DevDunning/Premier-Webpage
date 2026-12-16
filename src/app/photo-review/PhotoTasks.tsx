"use client";

type Task = { group: string; id: string; name: string; need: string };
export default function PhotoTasks({ rows, weekly }: { rows: Task[]; weekly: string[][] }) {
  function download(full = false) {
    const data = full ? weekly : [["Department","Store reference","Product","What to check","Factory model","Fabric or finish","Retailer URL"], ...rows.map(r => [r.group,r.id,r.name,r.need,"","",""])];
    const csv = data.map(line => line.map(v => '"' + (/^[=+@-]/.test(v) ? "'" + v : v).replaceAll('"','""') + '"').join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff",csv], {type:"text/csv;charset=utf-8"}));
    const a = document.createElement("a");
    a.href = url;
    a.download = full ? "Premier-weekly-inventory.csv" : "Premier-photo-checklist.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  return <section className="mt-6 rounded-2xl bg-stone-100 p-4 sm:p-6 print:bg-white print:p-0">
    <style>{`@media print { body > :not(main),main > :not(section),main > section:not(:has(table)),button,summary {display:none!important} tr{break-inside:avoid} table {font-size:10pt!important} }`}</style>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-stone-300 pb-5 print:hidden">
      <div className="max-w-xl">
        <h2 className="text-xl font-bold">Weekly inventory · {weekly.length - 1} records</h2>
        <p className="mt-1 text-sm text-stone-700">Mark changed rows as Update, Sold or Remove. Add new rows with Add. Keep existing references intact and enter prices only for clearance. Return the edited file for review.</p>
      </div>
      <button type="button" className="min-h-11 rounded-lg bg-gray-950 px-4 font-semibold text-white" onClick={() => download(true)}>Download weekly inventory</button>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-xl font-bold">Showroom checklist · {rows.length} items</h2>
      <div className="flex flex-wrap gap-2">
        <button className="min-h-11 rounded-lg border border-stone-400 px-4 font-semibold" onClick={() => { document.querySelector<HTMLDetailsElement>("#photo-list")?.setAttribute("open",""); window.print(); }}>Print</button>
        <button className="min-h-11 rounded-lg bg-red-700 px-4 font-semibold text-white" onClick={() => download()}>Download photo checklist</button>
      </div>
    </div>
    <details id="photo-list" className="mt-4">
      <summary className="cursor-pointer font-semibold">View missing photos by department</summary>
      <table className="mt-3 w-full table-fixed text-left text-sm">
        <thead><tr><th className="w-1/4">Reference</th><th>Item</th><th>What to check</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.group+r.id} className="border-t border-stone-300 align-top break-words">
          <td className="py-3 pr-2">{r.group}<br/><strong>{r.id}</strong></td>
          <td className="py-3 pr-2">{r.name}</td><td className="py-3">{r.need}</td>
        </tr>)}</tbody>
      </table>
    </details>
  </section>;
}
