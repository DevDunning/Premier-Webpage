"use client";

import { useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { showrooms } from "@/lib/locations";
import { trackEvent } from "@/lib/analytics";

type Props = {
  name: string;
  code?: string;
  mattress?: boolean;
  clearance?: boolean;
  location?: string;
};

export default function Inquiry({ name, code, mattress, clearance, location }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("");
  const [notice, setNotice] = useState("");
  const reference = code ? " (#" + code + ")" : "";
  const message = "Hi Premier! I'm interested in " + (clearance ? "the clearance offer for " : "") + name + reference +
    (size.trim() ? " in " + size.trim() : "") +
    (clearance ? ". Is it still available? Which showroom has it, and what condition is it in?"
      : mattress ? ". Could you confirm pricing and order time?"
      : ". Could you confirm the price and availability?");
  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice(label + " copied.");
    } catch {
      setNotice("Select the text above to copy it manually.");
    }
  }
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => {
        setOpen(true);
        dialog.current?.showModal();
        requestAnimationFrame(() => dialog.current?.querySelector("button")?.focus());
        trackEvent("inquiry_open", { item_id: code ?? name });
      }} className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-red-700 px-4 py-3 text-sm font-semibold text-white hover:bg-red-800">
        {clearance ? "Check this offer" : mattress ? "Ask about a size" : "Ask about this item"}
      </button>
      <dialog ref={dialog} aria-labelledby={title} onClose={() => { setOpen(false); setNotice(""); }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,28rem)] overflow-y-auto overscroll-contain rounded-2xl bg-white p-5 text-left text-gray-950 shadow-2xl backdrop:bg-black/55 sm:p-7">
        {open && <>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-red-700">Premier Furniture</p>
            <button type="button" aria-label="Close inquiry" onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-full bg-stone-100"><X size={20} /></button>
          </div>
          <h2 id={title} className="mt-2 text-xl font-bold">{name}</h2>
          {code && <div className="flex flex-wrap items-center gap-3 text-sm"><span className="select-all">Item # {code}</span><button type="button" className="min-h-11 font-semibold text-red-700 underline" onClick={() => copy(code, "Item number")}>Copy number</button></div>}
          {mattress && <label className="mt-3 block text-sm font-semibold">What size do you need?
            <input type="text" maxLength={60} placeholder="King, Twin XL or any other size" value={size} onChange={e => { setSize(e.target.value); setNotice(""); }} className="mt-1 block w-full rounded-lg border border-stone-400 px-3 py-3 text-base font-normal" />
          </label>}
          <div className="mt-4 grid gap-2">
            {showrooms.filter(store => !location || location === store.slug).map(store =>
              <a key={store.slug} href={store.phone} onClick={() => trackEvent("call_click", { location: store.slug, item_id: code ?? name })} className="flex min-h-12 flex-wrap items-center justify-between gap-1 rounded-xl bg-red-700 px-4 py-3 text-sm font-semibold text-white">
                <span>Call {store.shortName}</span><span>{store.phoneDisplay}</span>
              </a>)}
          </div>
          <p className="mt-5 text-sm font-semibold">Prefer Messenger?</p>
          <p className="mt-1 text-sm text-gray-600">Copy this message and paste it into your chat.</p>
          <p className="mt-2 select-all rounded-lg bg-stone-100 p-3 text-sm font-normal">{message}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm font-semibold">
            <button type="button" onClick={() => copy(message, "Message")} className="min-h-12 rounded-xl border border-stone-400">Copy message</button>
            <a href="https://m.me/premierfurnitureuc" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("messenger_click", { item_id: code ?? name })} className="grid min-h-12 place-items-center rounded-xl bg-gray-950 px-1 text-white">Open Messenger</a>
          </div>
          <p role="status" className="mt-2 text-sm text-gray-700">{notice}</p>
        </>}
      </dialog>
    </>
  );
}
