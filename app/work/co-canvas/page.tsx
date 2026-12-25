import type { Metadata } from "next";
import { CaseCover, CaseHero, CaseSection, CaseStudyShell, NumberedList, ProcessSection, ToolList } from "../../components/CaseStudyBlocks";
import coCanvasImage from "@/public/assets/co-canvas.jpg";

export const metadata: Metadata = {
  title: "Co-Canvas",
  description: "結合 AI 對話與視覺化節點畫布，讓生成內容成為可選擇、編輯與延伸的思考脈絡。",
};

export default function CoCanvasPage() {
  return <CaseStudyShell>
    <CaseHero compact label="AI Collaboration / Visual Thinking" title="Co-Canvas" subtitle="把 AI 對話變成看得見、能編輯，也能繼續延伸的思考脈絡。" meta={[
      { label: "我的角色", value: "產品設計、AI 互動設計、全端開發" },
      { label: "方法", value: "節點式資訊架構、生成預覽、情境化對話" },
      { label: "成果", value: "結合 AI 對話、多人權限與影片分析的視覺思考工具" },
    ]} links={[
      { label: "開啟 Live Demo", href: "https://co-canvas.fengyenchen.com/", primary: true },
      { label: "查看 GitHub", href: "https://github.com/fengyenchen/co-canvas" },
    ]} />

    <CaseCover href="/work/co-canvas" src={coCanvasImage} alt="Co-Canvas 編輯畫面，左側是 AI 對話，右側是以連線串起的節點畫布" />

    <CaseSection index="01 / CONCEPT" title={<>讓生成內容離開對話框，<br />成為可以整理的思考素材。</>}>
      <p>Co-Canvas 是一套結合 AI 對話與視覺化節點畫布的人機協作系統。使用者可以選取畫布上的節點作為上下文，要求 AI 拆解、延伸、比較或整理內容，再決定哪些建議值得加入自己的思考結構。</p>
      <p>專案將 AI 的回覆視為可被檢視與選擇的提案，而不是直接覆蓋使用者的內容；對話、節點和連線因此能共同留下推理過程。</p>
    </CaseSection>

    <ProcessSection index="02 / COLLABORATION FLOW" title={<>從選取脈絡，<br />到形成自己的知識結構。</>} items={[
      { title: "選取", text: "從畫布挑選相關節點，明確指定這次對話的上下文。" },
      { title: "共創", text: "透過 AI 拆解、延伸、比較或整理既有內容。" },
      { title: "決定", text: "先預覽生成節點，再選擇是否加入並連回畫布。" },
    ]} />

    <CaseSection index="03 / SYSTEM DESIGN" title={<>讓自由探索與持續使用，<br />都能留在同一個工作空間。</>}>
      <NumberedList items={[
        { title: "可持續編輯的畫布", text: "支援新增、拖曳、連線、自動排版、搜尋與 Undo／Redo，讓生成內容能繼續被修改。" },
        { title: "本機與雲端專案", text: "未登入時可直接以 localStorage 保存；登入後則能使用 Neon Postgres 跨裝置管理專案。" },
        { title: "協作與權限", text: "以擁有者、編輯者與檢視者權限支援私人或公開專案，讓畫布可以分享也保有控制。" },
        { title: "多媒體脈絡", text: "影片節點可標記片段時間，並讓 AI 分析所選片段，使影音內容也能進入思考流程。" },
      ]} />
      <ToolList tools={["React", "TypeScript", "React Flow", "Zustand", "FastAPI", "Gemini", "Neon Postgres"]} />
    </CaseSection>
  </CaseStudyShell>;
}
