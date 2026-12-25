import { ViewTransition, type ReactNode } from "react";

/** 同一件作品的卡片與內頁使用相同 href，換頁時封面會從卡片延伸成內頁封面。 */
export function CoverTransition({ href, children }: { href: string; children: ReactNode }) {
  return <ViewTransition name={`cover${href.replaceAll("/", "-")}`} share="cover" default="none">{children}</ViewTransition>;
}
