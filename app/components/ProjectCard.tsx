import Image from "next/image";
import Link from "next/link";
import type { Project } from "../data/projects";

const linkClass = "group border-t border-(--ink) pt-3.5 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary)";
const imageClass = "object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-focus-visible:scale-105 group-active:scale-105 motion-reduce:transform-none motion-reduce:transition-none";

function ProjectDetails({ project, large = false }: { project: Project; large?: boolean }) {
  return <div className="flex min-w-0 flex-1 flex-col">
    <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.13em] text-(--primary)">{project.kind}</p>
    <h3 className={`${large ? "text-[clamp(38px,5.2vw,72px)]" : "text-[clamp(32px,3.4vw,50px)]"} mb-4 font-semibold leading-[1.04] tracking-[-0.055em]`}>{project.title}</h3>
    <p className="mb-8 max-w-155 text-[15px] leading-[1.7] text-(--muted)">{project.description}</p>
    <div className="mt-auto flex items-end justify-between gap-6 border-t border-(--line) pt-3.5 transition-colors duration-300 group-hover:border-(--primary) group-focus-visible:border-(--primary) group-active:border-(--primary)">
      <div><span className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-(--primary)">{project.metaLabel}</span><p className="mt-1.5 text-xs">{project.meta}</p></div>
      <b className="text-xl transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" aria-hidden="true">↗</b>
    </div>
  </div>;
}

export function PhysicalProjectCard({ project }: { project: Project }) {
  return <Link href={project.href} className={`${linkClass} flex flex-col`}>
    <div className="relative aspect-3/2 overflow-hidden bg-(--soft)">
      <Image className={imageClass} src={project.image} alt={project.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" />
    </div>
    <div className="flex flex-1 pt-5"><ProjectDetails project={project} /></div>
  </Link>;
}

export function WebProjectCard({ project }: { project: Project }) {
  return <Link href={project.href} className={`${linkClass} flex flex-col`}>
    <div className="relative aspect-[1.91/1] overflow-hidden bg-(--soft)">
      <Image className={imageClass} src={project.image} alt={project.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" />
    </div>
    <div className="flex flex-1 pt-5"><ProjectDetails project={project} /></div>
  </Link>;
}
