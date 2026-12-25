import type { Metadata } from "next";
import { ProjectGrid } from "../components/ProjectCard";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { physicalProjects, projects, webProjects } from "../data/projects";

export const metadata: Metadata = {
  title: "所有作品",
  description: "馮妍禎的人機互動、實體原型、Web、AI 與 Creative Coding 作品。",
};

const wrap = "mx-auto w-full max-w-310 px-4 md:px-8";

export default function WorkPage() {
  return <main>
    <SiteHeader />
    <header className={`${wrap} py-16 md:py-24`}>
      <p className="text-[11px] font-extrabold tracking-[0.14em] text-(--primary)">WORK / 01—{String(projects.length).padStart(2, "0")}</p>
      <h1 className="my-9 text-[clamp(54px,8.6vw,120px)] font-semibold leading-[1.1] tracking-[-0.045em]">所有作品</h1>
      <p className="max-w-185 text-[clamp(18px,2.3vw,30px)] leading-[1.55] tracking-[-0.03em]">從實體互動與軟硬整合，到 Web、生成式 AI 與 Creative Coding。</p>
    </header>

    <section className={`${wrap} py-16 md:py-24`} id="physical">
      <div className="mb-12 border-b border-(--ink) pb-5"><p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--primary)">Physical Interaction / {String(physicalProjects.length).padStart(2, "0")}</p><h2 className="mt-3 text-[clamp(28px,4.2vw,56px)] font-medium tracking-[-0.035em]">實體互動與軟硬整合</h2></div>
      <ProjectGrid projects={physicalProjects} />
    </section>

    <section className={`${wrap} py-16 md:py-24`} id="web">
      <div className="mb-12 border-b border-(--ink) pb-5"><p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--primary)">Web &amp; AI / {String(webProjects.length).padStart(2, "0")}</p><h2 className="mt-3 text-[clamp(28px,4.2vw,56px)] font-medium tracking-[-0.035em]">數位產品、生成式 AI 與 Creative Coding</h2></div>
      <ProjectGrid projects={webProjects} />
    </section>
    <SiteFooter />
  </main>;
}
