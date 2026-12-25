import type { StaticImageData } from "next/image";
import nookaProductImage from "@/public/assets/nooka-product.jpg";
import makeNtuImage from "@/public/assets/make-ntu.jpg";
import soulAtelierImage from "@/public/assets/soul-atelier.jpg";
import pixelArtGeneratorImage from "@/public/assets/pixel-art-generator.jpg";
import r3fPracticeImage from "@/public/assets/r3f-practice.jpg";
import coCanvasImage from "@/public/assets/co-canvas.jpg";
import creativeCodingSketchbookImage from "@/public/assets/creative-coding-sketchbook.jpg";
import mazeImage from "@/public/assets/maze.jpg";

export type ProjectCategory = "physical" | "web";

export type Project = {
  index: string;
  title: string;
  kind: string;
  description: string;
  metaLabel: string;
  meta: string;
  image: StaticImageData;
  imageAlt: string;
  href: string;
  category: ProjectCategory;
  featured: boolean;
};

export const projects: Project[] = [
  { index: "01", title: "Nooka", kind: "OpenHCI '26 · Physical Interaction", description: "讓使用者在固定座位上，重新掌握專注、休息與被打擾的邊界。", metaLabel: "My role", meta: "硬體實作 · 燈光控制 · 手機端控制", image: nookaProductImage, imageAlt: "Nooka 桌上型互動隔板的產品情境", href: "/work/nooka", category: "physical", featured: true },
  { index: "02", title: "多模組化救災探勘載具", kind: "MakeNTU 2026 · IoT System", description: "讓救災人員在不進入高風險區域的情況下，感知環境並操作任務模組。", metaLabel: "My role", meta: "IoT 監控 · 車體與模組電控 · 結構設計", image: makeNtuImage, imageAlt: "多模組化救災探勘載具專案", href: "/work/make-ntu", category: "physical", featured: true },
  { index: "03", title: "Soul Atelier", kind: "Web App · AI Interaction", description: "融合 3D 互動視覺與生成式 AI 的人格探索體驗。", metaLabel: "Tools", meta: "React · R3F · Gemini", image: soulAtelierImage, imageAlt: "Soul Atelier 首頁，米白底色上的彩色 3D 皇冠與「探索你的靈魂」標題", href: "/work/soul-atelier", category: "web", featured: true },
  { index: "04", title: "Pixel Art Generator", kind: "Creative Tool · Web", description: "支援像素化、手繪編輯、專案儲存與 PNG 匯出的線上創作工具。", metaLabel: "Tools", meta: "React · Canvas · TypeScript", image: pixelArtGeneratorImage, imageAlt: "Pixel Art Generator 編輯器，畫布上是一顆像素蘋果", href: "/work/pixel-art-generator", category: "web", featured: false },
  { index: "05", title: "R3F Practice", kind: "3D Web · Experiment", description: "將自製 3D 模型帶進瀏覽器，探索物件、鏡頭與互動的關係。", metaLabel: "Tools", meta: "R3F · Three.js · 3D Modeling", image: r3fPracticeImage, imageAlt: "R3F Practice 的瓶蓋頁面，深色背景中發光的紅色 M 字瓶蓋", href: "/work/r3f-practice", category: "web", featured: false },
  { index: "06", title: "Co-Canvas", kind: "AI Collaboration · Visual Thinking", description: "把 AI 對話轉化成可選擇、編輯與連結的視覺節點，讓思考脈絡留在畫布上。", metaLabel: "Tools", meta: "React · FastAPI · Gemini · Neon", image: coCanvasImage, imageAlt: "Co-Canvas 編輯畫面，左側是 AI 對話，右側是以連線串起的節點畫布", href: "/work/co-canvas", category: "web", featured: true },
  {
    index: "07",
    title: "Creative Coding Sketchbook",
    kind: "Creative Coding · Generative Art",
    description: "以規則、隨機性與影像處理持續探索圖樣、流動與數位敘事的生成式創作合集。",
    metaLabel: "Tools",
    meta: "p5.js · JavaScript · OpenProcessing",
    image: creativeCodingSketchbookImage,
    imageAlt: "六件 Creative Coding 生成藝術作品拼貼",
    href: "/work/creative-coding",
    category: "web",
    featured: false,
  },
  {
    index: "08",
    title: "Maze",
    kind: "Course Project · Physical Interaction",
    description: "牆會隨著每一步升起或降下的 5×5 實體迷宮，讓玩家用手移動棋子，推理每面牆什麼時候能通過。",
    metaLabel: "My role",
    meta: "電路接線 · Arduino 韌體",
    image: mazeImage,
    imageAlt: "組裝完成的 Maze 實體迷宮，棋子站在方塊上，旁邊的筆電顯示同步的遊戲畫面",
    href: "/work/maze",
    category: "physical",
    featured: false,
  },
];

export const physicalProjects = projects.filter((project) => project.category === "physical");
export const webProjects = projects.filter((project) => project.category === "web");
