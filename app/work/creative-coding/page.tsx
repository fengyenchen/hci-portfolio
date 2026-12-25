import type { Metadata } from "next";
import { ArtworkGrid, CaseHero, CaseSection, CaseStudyShell, MediaGallery, ProcessSection, ToolList } from "../../components/CaseStudyBlocks";
import creativeStaticEchoesImage from "@/public/assets/creative-static-echoes.jpg";
import creativeSystemFailureImage from "@/public/assets/creative-system-failure.jpg";
import creativeSlicesMidnightImage from "@/public/assets/creative-slices-midnight.jpg";
import creativeBecomingImage from "@/public/assets/creative-becoming.jpg";
import creativeLifeImage from "@/public/assets/creative-life.jpg";
import creativeRippleImage from "@/public/assets/creative-ripple.jpg";
import creativeCodingOpenprocessingImage from "@/public/assets/creative-coding-openprocessing.png";
import creativeCodingStudiesImage from "@/public/assets/creative-coding-studies.png";

export const metadata: Metadata = {
  title: "Creative Coding Sketchbook",
  description: "以 p5.js 與 JavaScript 探索圖樣、流動、影像處理與生成式敘事的 Creative Coding 作品合集。",
};

const selectedWorks = [
  { src: creativeStaticEchoesImage, alt: "Static Echoes 靜態迴聲", caption: "Static Echoes 靜態迴聲 · 幾何圖樣與視覺干涉", href: "https://openprocessing.org/sketch/2858540" },
  { src: creativeSystemFailureImage, alt: "SYSTEM FAILURE 系統故障：成功", caption: "SYSTEM_FAILURE · 錯誤美學與資訊層疊", href: "https://openprocessing.org/sketch/2860071" },
  { src: creativeSlicesMidnightImage, alt: "Slices of Midnight 午夜的切片", caption: "Slices of Midnight · 城市結構與夜間資料感", href: "https://openprocessing.org/sketch/2853824" },
  { src: creativeBecomingImage, alt: "Becoming 流變", caption: "Becoming 流變 · 流場與方向性的累積", href: "https://openprocessing.org/sketch/2848595" },
  { src: creativeLifeImage, alt: "Life 生命", caption: "Life 生命 · 遞迴生長與自然結構", href: "https://openprocessing.org/sketch/2782260" },
  { src: creativeRippleImage, alt: "Ripple 漣漪", caption: "Ripple 漣漪 · 波紋、旋轉與時間變化", href: "https://openprocessing.org/sketch/2737712" },
];

export default function CreativeCodingPage() {
  return <CaseStudyShell>
    <CaseHero compact label="Creative Coding / Generative Art" title={<>Creative Coding<br />Sketchbook</>} subtitle="把程式視為創作媒材，在規則與偶然之間持續觀察圖樣如何生成、流動與轉變。" meta={[
      { label: "我的角色", value: "概念發想、視覺系統設計、程式創作" },
      { label: "方法", value: "生成規則、參數迭代、影像處理、視覺實驗" },
      { label: "成果", value: "持續更新的生成藝術與程式創作合集" },
    ]} links={[
      { label: "查看 OpenProcessing", href: "https://openprocessing.org/@u538257#sketches", primary: true },
    ]} />

    <ArtworkGrid items={selectedWorks} />

    <CaseSection index="01 / APPROACH" title={<>不是先畫出答案，<br />而是設計一套會長出畫面的規則。</>}>
      <p>每件 sketch 都從一個可觀察的行為開始：重複如何形成節奏、擾動如何留下痕跡、簡單單元如何累積成城市或生命結構。程式不只是執行工具，也是協助我測試視覺假設的方法。</p>
      <p>我保留參數調整與意外結果，讓作品在控制與不可預期之間取得平衡；同一套邏輯因此能產生不同狀態，而不是只輸出一張固定畫面。</p>
    </CaseSection>

    <ProcessSection index="02 / ITERATION" title={<>從規則出發，<br />用反覆觀察決定畫面。</>} items={[
      { title: "定義單元", text: "先選擇點、線、網格、粒子或影像像素，建立最小的視覺語彙。" },
      { title: "加入關係", text: "透過重複、遞迴、雜訊與流場，讓單元形成節奏與空間結構。" },
      { title: "調整感受", text: "反覆測試密度、速度、配色與留白，保留最能傳達主題的狀態。" },
    ]} />

    <CaseSection index="03 / STUDIES" title={<>從影像處理到藝術家研究，<br />把練習變成自己的視覺語言。</>}>
      <p>除了獨立的生成作品，我也用程式重新觀看自己的影像，並研究 Vera Molnár 等以規則與變化建立作品的藝術家。這些練習讓我不只模仿畫面，而是拆解背後的構成方式，再轉化成可延伸的程式系統。</p>
      <ToolList tools={["p5.js", "JavaScript", "OpenProcessing", "Generative Systems", "Image Processing"]} />
    </CaseSection>

    <MediaGallery items={[
      { src: creativeCodingOpenprocessingImage, alt: "OpenProcessing 生成藝術作品縮圖整理", caption: "持續更新的 OpenProcessing sketches：圖樣、流場、城市、生命與錯誤美學。", wide: true },
      { src: creativeCodingStudiesImage, alt: "自畫像與 Vera Molnár 程式藝術研究", caption: "自畫像影像處理與 Vera Molnár 視覺規則研究。", wide: true },
    ]} />
  </CaseStudyShell>;
}
