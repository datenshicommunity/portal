"use client";
import React, { useState } from "react";
import { MdCheck, MdContentCopy } from "react-icons/md";

const FLAG = "-devserver datenshi.pw";

/** The Target box of a Windows shortcut, with the part to add marked and ready to copy. */
export default function ConnectFlag() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(FLAG);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // The clipboard can be blocked. The text can still be selected.
    }
  }

  return (
    <div className="rounded-xl border border-white/15 bg-background/80 p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-primary-50/70">Target</span>
        <button
          type="button"
          onClick={copy}
          className="-my-1 flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-bold text-primary-200 transition-colors hover:bg-muted"
        >
          {copied ? <MdCheck size={16} /> : <MdContentCopy size={16} />}
          <span aria-live="polite">{copied ? "Copied" : "Copy the flag"}</span>
        </button>
      </div>
      <div className="mt-2 rounded-md border border-white/15 bg-black/30 px-3 py-2.5 font-mono text-[13px] leading-6 [overflow-wrap:anywhere]">
        <span className="text-primary-50/60">…\osu!\osu!.exe</span>{" "}
        <mark className="select-all whitespace-nowrap rounded bg-halo/15 px-1.5 py-0.5 text-halo">{FLAG}</mark>
      </div>
    </div>
  );
}
