"use client";

type Task = { group: string; id: string; name: string; need: string };
export default function PhotoTasks({ rows }: { rows: Task[] }) {
  function download() {
    const data = [["Department","Store reference","Product","What to check","Factory model","Fabric or finish","Retailer URL"], ...rows.map(r => [r.group,r.id,r.name,r.need,"","",""])];
    const csv = data.map(line => line.map(v => '"' + v.replaceAll('"','""') + '"').join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff",csv], {type:"text/csv;charset=utf-8"}));
    const a = document.createElement("a");
    a.href = url;
    a.download = "Premier-photo-checklist.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  return <section className="mt-6 rounded-2xl bg-stone-100 p-4 sm:p-6 print:bg-white print:p-0">
    <style>{`@media print { body > :not(main),main > :not(section),main > section:not(:has(table)),button,summary {display:none!important} tr{break-inside:avoid} table {font-size:10pt!important} }`}</style>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-xl font-bold">Showroom checklist · {rows.length} items</h2>
      <div className="flex gap-2">
        <button className="min-h-11 rounded-lg border border-stone-400 px-4 font-semibold" onClick={() => { document.querySelector<HTMLDetailsElement>("#photo-list")?.setAttribute("open",""); window.print(); }}>Print</button>
        <button className="min-h-11 rounded-lg bg-red-700 px-4 font-semibold text-white" onClick={download}>Download CSV</button>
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
