import Image from "next/image";
import Link from "next/link";
import type { Project } from "../data/projects";
import { CoverTransition } from "./CoverTransition";

const linkClass = "reveal group flex flex-col gap-5 border-t border-(--ink) pt-3.5 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary)";
const imageClass = "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none";
const ratioClass = { physical: "aspect-3/2", web: "aspect-[1.91/1]" };

function ProjectCard({ project, lead = false }: { project: Project; lead?: boolean }) {
  return <Link href={project.href} className={`${linkClass} ${lead ? "md:col-span-2 md:grid md:grid-cols-[1.7fr_1fr] md:gap-8" : ""}`}>
    <CoverTransition href={project.href}>
      <div className={`relative overflow-hidden bg-(--soft) ${ratioClass[project.category]}`}>
        <Image className={imageClass} src={project.image} alt={project.imageAlt} fill placeholder="blur" sizes={lead ? "(min-width: 1240px) 730px, (min-width: 768px) 60vw, 100vw" : "(min-width: 1240px) 572px, (min-width: 768px) 50vw, 100vw"} />
      </div>
    </CoverTransition>
    <div className="flex min-w-0 flex-1 flex-col">
      <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.13em] text-(--primary)">{project.kind}</p>
      <h3 className={`${lead ? "text-[clamp(32px,4.4vw,60px)]" : "text-[clamp(30px,3.2vw,46px)]"} mb-4 font-semibold leading-[1.1] tracking-[-0.035em]`}>{project.title}</h3>
      <p className="mb-8 max-w-155 text-[15px] leading-[1.7] text-(--muted)">{project.description}</p>
      <div className="mt-auto flex items-end justify-between gap-6 border-t border-(--line) pt-3.5 transition-colors duration-300 group-hover:border-(--primary) group-focus-visible:border-(--primary)">
        <div><span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-(--primary)">{project.metaLabel}</span><p className="mt-1.5 text-[13px]">{project.meta}</p></div>
        <b className="text-xl transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" aria-hidden="true">↗</b>
      </div>
    </div>
  </Link>;
}

/** 兩欄作品列表。作品數為單數時，第一件會放大成橫跨兩欄，避免最後留下空格。 */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-20">
    {projects.map((project, index) => <ProjectCard key={project.index} project={project} lead={index === 0 && projects.length % 2 === 1} />)}
  </div>;
}
