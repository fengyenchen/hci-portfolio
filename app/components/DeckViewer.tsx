"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

/** 簡報檔案很大，因此先顯示封面，按下後才載入 PDF。 */
export function DeckViewer({ src, title, poster, size }: { src: string; title: string; poster: StaticImageData; size?: string }) {
  const [open, setOpen] = useState(false);
  const sizeLabel = size ? `（PDF，${size}）` : "（PDF）";
  const buttonClass = "absolute bottom-4 right-4 border border-(--ink) bg-(--ink) px-5 py-3 text-xs font-extrabold text-white transition-colors duration-300 ease-out group-hover:bg-white group-hover:text-(--ink) group-focus-visible:bg-white group-focus-visible:text-(--ink) md:bottom-6 md:right-6";
  const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary)";
  const cover = <Image className="h-auto w-full" src={poster} alt={`${title}封面`} placeholder="blur" sizes="(min-width: 1240px) 1176px, 100vw" />;

  if (open) {
    return <iframe className="mt-8 h-[70vh] min-h-120 max-h-225 w-full border border-(--ink) bg-white" src={`${src}#view=FitH`} title={title} />;
  }

  return <>
    <button className={`group relative mt-8 hidden w-full cursor-pointer border border-(--ink) text-left md:block ${focusClass}`} type="button" onClick={() => setOpen(true)}>
      {cover}
      <span className={buttonClass}>在這裡瀏覽簡報{sizeLabel}</span>
    </button>
    {/* 手機瀏覽器通常無法在頁面內翻閱 PDF，直接另開檔案 */}
    <a className={`group relative mt-8 block border border-(--ink) md:hidden ${focusClass}`} href={src} target="_blank" rel="noreferrer">
      {cover}
      <span className={buttonClass}>開啟簡報{sizeLabel} ↗</span>
    </a>
  </>;
}
