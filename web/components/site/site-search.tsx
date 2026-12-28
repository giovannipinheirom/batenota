"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

export interface SearchItem {
  title: string;
  /** Where the page belongs, shown beside the title. */
  group: string;
  /** Searched too, not shown. */
  text?: string;
  href: string;
}

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Every word typed must be in the item; accents and capitals do not matter. */
export function findPages(items: SearchItem[], query: string): SearchItem[] {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => words.every((word) => plain(`${item.title} ${item.group} ${item.text ?? ""}`).includes(word)));
}

interface SearchLabels { open: string; close: string; placeholder: string; empty: string }

/** The magnifier of the header: finds a page of the site by its name. */
export function SiteSearch({ items, labels }: { items: SearchItem[]; labels: SearchLabels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const found = findPages(items, query);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" aria-label={labels.open} onClick={() => dialog.current?.showModal()} className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full text-text transition-colors hover:bg-active">
        <Search aria-hidden size={20} strokeWidth={1.75} />
      </button>
      <dialog
        ref={dialog}
        aria-label={labels.open}
        onClose={() => setQuery("")}
        onClick={(event) => event.target === event.currentTarget && close()}
        className="mx-auto mt-[12vh] w-[min(600px,calc(100vw-32px))] overflow-hidden rounded-[20px] bg-white p-0 text-text shadow-[0_40px_80px_-24px_rgba(17,21,59,0.5)] backdrop:bg-ink/50"
      >
        <div className="flex max-h-[70vh] flex-col">
          <div className="flex items-center gap-3 border-b border-border py-2 pl-5 pr-2">
            <Search aria-hidden size={20} strokeWidth={1.75} className="flex-none text-text-3" />
            <input
              autoFocus
              type="text"
              enterKeyHint="search"
              autoComplete="off"
              aria-label={labels.placeholder}
              placeholder={labels.placeholder}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-11 min-w-0 flex-1 bg-transparent text-[17px] !outline-none placeholder:text-text-3"
            />
            <button type="button" aria-label={labels.close} onClick={close} className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full text-text-2 transition-colors hover:bg-active">
              <X aria-hidden size={20} strokeWidth={1.75} />
            </button>
          </div>
          <ul className="overflow-y-auto p-2">
            {found.map((item) => (
              <li key={item.title}>
                <Link href={item.href} onClick={close} className="flex items-baseline justify-between gap-4 rounded-[12px] px-3 py-2.5 text-[16px] transition-colors hover:bg-active focus-visible:bg-active">
                  <span className="font-medium">{item.title}</span>
                  <span className="flex-none text-[14px] text-text-2">{item.group}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p role="status" className={found.length ? "sr-only" : "px-5 pb-6 pt-3 text-[16px] text-text-2"}>{found.length ? "" : labels.empty}</p>
        </div>
      </dialog>
    </>
  );
}
