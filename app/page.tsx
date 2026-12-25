import Link from "next/link";
import { ProjectGrid } from "./components/ProjectCard";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { physicalProjects, webProjects } from "./data/projects";

const wrap = "mx-auto w-full max-w-310 px-4 md:px-8";

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className={`${wrap} flex min-h-138 flex-col justify-between py-14 md:min-h-120 md:py-20`}>
        <p className="m-0 text-[11px] font-extrabold tracking-[0.14em] text-(--primary)">HCI / CREATIVE TECHNOLOGY / TAIPEI</p>
        <h1 className="my-10 max-w-295 text-[clamp(46px,7.2vw,104px)] font-semibold leading-[1.18] tracking-[-0.045em]">
          把數位邏輯，
          <span className="block text-(--primary)"><span className="inline-block">做成可以</span><span className="inline-block">摸得到的互動。</span></span>
        </h1>
        <div className="flex items-end justify-between gap-10">
          <p className="m-0 max-w-162.5 text-[clamp(17px,1.65vw,23px)] leading-[1.7] tracking-[-0.02em]">
            我是<span className="font-bold px-1">馮妍禎</span>，臺大工管系 B12。我在 Web、硬體與空間之間工作，把研究洞察轉化成能被感受、操作與驗證的互動原型。
          </p>
          <a className="hidden size-16.5 shrink-0 place-items-center rounded-full border border-(--ink) text-2xl transition-[color,background-color,transform] duration-300 ease-out hover:translate-y-1 hover:bg-(--ink) hover:text-white focus-visible:translate-y-1 focus-visible:bg-(--ink) focus-visible:text-white sm:grid" href="#work" aria-label="前往作品區">↓</a>
        </div>
      </section>

      <section className="overflow-hidden border-y border-(--ink) py-4" aria-label="能力摘要">
        <div className="flex w-max animate-[ticker-left_22s_linear_infinite] text-xs font-extrabold tracking-[0.12em] will-change-transform motion-reduce:animate-none md:hidden">
          <span className="shrink-0 pr-8">USER RESEARCH · PHYSICAL COMPUTING · PROTOTYPING · WEB DEVELOPMENT · CREATIVE CODING ·</span>
          <span className="shrink-0 pr-8" aria-hidden="true">USER RESEARCH · PHYSICAL COMPUTING · PROTOTYPING · WEB DEVELOPMENT · CREATIVE CODING ·</span>
        </div>
        <div className="hidden text-center text-xs font-extrabold tracking-[0.12em] md:block">USER RESEARCH · PHYSICAL COMPUTING · PROTOTYPING · WEB DEVELOPMENT · CREATIVE CODING</div>
      </section>

      <section className={`${wrap} py-24 md:py-32`} id="work">
        <div className="mb-16 grid items-end gap-6 md:grid-cols-[1fr_2fr]">
          <p className="m-0 text-[11px] font-extrabold tracking-[0.14em] text-(--primary)">SELECTED WORK</p>
          <h2 className="m-0 text-[clamp(30px,4.8vw,66px)] font-medium leading-[1.15] tracking-[-0.035em]">從問題定義到真實回饋。</h2>
        </div>

        <div aria-label="精選作品">
          <div className="mb-10 flex items-end justify-between gap-6 border-b border-(--line) pb-4">
            <div><p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--primary)">Physical Interaction</p><h3 className="mt-2 text-[clamp(25px,3vw,40px)] font-medium tracking-[-0.045em]">實體互動與軟硬整合</h3></div>
            <Link className="shrink-0 text-xs font-extrabold transition-colors duration-300 hover:text-(--primary) focus-visible:text-(--primary)" href="/work#physical">查看全部 {physicalProjects.length} 件 ↗</Link>
          </div>
          <ProjectGrid projects={physicalProjects.filter((project) => project.featured)} />

          <div className="mb-10 mt-28 flex items-end justify-between gap-6 border-b border-(--line) pb-4 md:mt-36">
            <div><p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--primary)">Web &amp; AI</p><h3 className="mt-2 text-[clamp(25px,3vw,40px)] font-medium tracking-[-0.045em]">數位產品、生成式 AI 與 Creative Coding</h3></div>
            <Link className="shrink-0 text-xs font-extrabold transition-colors duration-300 hover:text-(--primary) focus-visible:text-(--primary)" href="/work#web">查看全部 {webProjects.length} 件 ↗</Link>
          </div>
          <ProjectGrid projects={webProjects.filter((project) => project.featured)} />
        </div>
      </section>

      <section className={wrap} id="about">
        <p className="border-t border-(--ink) pt-20 md:pt-28 text-[11px] font-extrabold tracking-[0.14em] text-(--primary)">ABOUT / APPROACH</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr_0.75fr] lg:gap-16">
          <h2 className="text-[clamp(36px,3.4vw,48px)] font-medium leading-[1.2] tracking-[-0.035em]">技術是媒介，<br />人的感受才是起點。</h2>
          <div className="space-y-6 text-[17px] leading-[1.8] text-[#3f443f]">
            <p>我關心科技如何進入人的身體、空間與日常。比起只把功能做出來，我更在意問題為什麼值得被解決，以及每一次操作會帶來什麼感受。</p>
            <p>我的背景讓我能參與使用者研究、介面設計、全端開發、Arduino 與硬體原型，並在團隊裡把不同語言接成同一段可被測試的體驗。</p>
          </div>
          <dl className="m-0">
            {[['Research','Interview · CJM · Synthesis'],['Build','Web · Arduino · IoT'],['Create','Creative Coding · 3D · Figma']].map(([title, detail]) => (
              <div className="mb-5 border-b border-(--line) pb-5" key={title}><dt className="text-[11px] font-extrabold uppercase tracking-widest text-(--primary)">{title}</dt><dd className="mt-2 text-[13px] leading-6 text-(--muted)">{detail}</dd></div>
            ))}
          </dl>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-(--ink) pb-16 pt-7 sm:flex-row">
          <p className="text-xl">互動研究、實體原型、跨域合作</p>
          <div className="flex gap-7 text-sm font-extrabold"><a className="transition-colors duration-300 ease-out hover:text-(--primary) focus-visible:text-(--primary)" href="https://www.fengyenchen.com/" target="_blank" rel="noreferrer">個人網站 ↗</a><a className="transition-colors duration-300 ease-out hover:text-(--primary) focus-visible:text-(--primary)" href="https://github.com/fengyenchen" target="_blank" rel="noreferrer">GitHub ↗</a></div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
