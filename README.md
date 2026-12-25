# HCI Portfolio

馮妍禎的人機互動與 Creative Technology 作品集。網站以「把數位邏輯，做成可以摸得到的互動」為主軸，收錄實體互動、軟硬整合、Web、生成式 AI、3D Web 與 Creative Coding 專案。

首頁只呈現各類型的精選作品；`/work` 提供完整作品列表，每件作品都有獨立個案頁。

## 技術架構

- React 19
- Next.js 16（App Router）
- Tailwind CSS 4
- TypeScript
- Vercel 部署

網站不需要資料庫。作品卡片資料集中在 `app/data/projects.ts`，作品內頁則各自放在 `app/work/`。所有版面與響應式設計都使用 Tailwind utilities；`app/globals.css` 僅保留 Tailwind 匯入、全站顏色與字體、捲動淡入及換頁動畫。

## 資料夾結構

```text
hci-portfolio/
├─ app/
│  ├─ components/
│  │  ├─ CaseElements.tsx     # 作品頁基礎排版元件
│  │  ├─ CaseStudyBlocks.tsx  # 可填資料的作品頁區塊
│  │  ├─ CoverTransition.tsx  # 卡片封面延伸成內頁封面的換頁動畫
│  │  ├─ DeckViewer.tsx       # 按下後才載入 PDF 的簡報檢視器
│  │  ├─ ProjectCard.tsx      # 首頁與作品列表的共用卡片與格線
│  │  ├─ SiteHeader.tsx       # 共用導覽列
│  │  └─ SiteFooter.tsx       # 共用頁尾
│  ├─ component-preview/
│  │  └─ page.tsx             # 內部元件預覽頁（noindex）
│  ├─ work/
│  │  ├─ page.tsx                    # 依類型分類的完整作品列表
│  │  ├─ _template/page.example.tsx  # 新作品頁範本
│  │  └─ .../page.tsx                 # 各作品的獨立個案頁
│  ├─ data/
│  │  └─ projects.ts          # 作品卡片、分類與精選狀態
│  ├─ globals.css             # Tailwind 匯入與全站顏色變數
│  ├─ layout.tsx              # 全站語系、SEO 與社群預覽設定
│  └─ page.tsx                # 首頁
├─ public/
│  ├─ assets/                 # 網站實際使用的專案圖片
│  └─ og.png                  # 社群分享預覽圖
├─ next.config.ts             # Next.js 設定
├─ postcss.config.mjs         # Tailwind CSS / PostCSS 設定
├─ package.json
└─ README.md
```

## 本機開發

需要 Node.js 22.13 以上版本。

```bash
npm install
npm run dev
```

正式建置：

```bash
npm run build
```

其他檢查：

```bash
npm run lint
```

## 部署

專案使用標準 Next.js 設定，不需要 `vercel.json`。Vercel 連接 GitHub repository 後，推送到 production branch 即可自動建置與部署。

- Framework Preset：Next.js
- Install Command：`npm install`
- Build Command：`npm run build`
- Output Directory：使用 Vercel 預設值

## 作品頁元件預覽

啟動本機開發伺服器後，開啟：

[http://localhost:3000/component-preview](http://localhost:3000/component-preview)

這個頁面不會出現在網站導覽，並設定為 `noindex`。它仍是一個可直接輸入網址開啟的路由，因此用途是內部預覽，不是密碼保護頁面。

預覽頁用來查看主要作品頁區塊；目前可重用區塊包括：

- `CaseStudyShell`：導覽列、所有作品連結與頁尾
- `CaseHero`：標題、摘要、三欄資訊與外部連結
- `CaseCover`：保留原圖比例的作品封面
- `CaseSection`：一般文字章節
- `PrincipleGrid`：三欄設計原則
- `ProcessSection`：三欄或四欄流程
- `NumberedList`、`DefinitionList`、`ToolList`
- `MediaGallery`：一般圖片與說明
- `ArtworkGrid`：可連到外部作品的正方形作品網格
- `FlowSteps`、`ProjectDeck`

## 封面圖片規格

- 實體互動作品：橫式 `3:2`
- Web、AI 與 Creative Coding：`1.91:1`
- 作品內頁圖片：保留原圖比例，不強制裁切

封面放在 `public/assets/`，在 `projects.ts` 以 `import` 匯入後，由 `image` 與 `imageAlt` 指定。列表卡片會在固定比例的外框內使用 `object-cover`，因此重要內容應避免貼近圖片邊緣。

## 新增作品

1. 複製 `app/work/_template/page.example.tsx`。
2. 建立 `app/work/作品網址/page.tsx`，把範本內容貼入。
3. 填寫頁面的 `metadata`、`CaseHero` 與需要的內容區塊。
4. 把圖片放進 `public/assets/`（副檔名使用小寫），在頁面上方以 `import` 匯入，再填入 `CaseCover`、`MediaGallery` 或 `ArtworkGrid`。圖片會自動縮放、延後載入並先顯示模糊預覽。`CaseCover` 的 `href` 要與作品卡片相同，換頁動畫才會銜接；簡報則需另外提供封面圖給 `ProjectDeck` 的 `poster`。
5. 在 `app/data/projects.ts` 加入作品卡片資料；首頁與完整作品列表會共用這份資料。
6. 依作品類型設定 `category`：實體互動使用 `physical`，Web、AI 或 Creative Coding 使用 `web`。
7. 設定 `featured: true` 才會出現在首頁；設為 `false` 仍會保留在 `/work` 完整列表。

作品卡片欄位：

| 欄位 | 用途 |
| --- | --- |
| `index` | 作品排序編號 |
| `title`、`kind`、`description` | 卡片標題、類型與簡介 |
| `metaLabel`、`meta` | 角色或工具摘要 |
| `image`、`imageAlt` | 匯入的封面圖片與替代文字 |
| `href` | 作品內頁路由 |
| `category` | `physical` 或 `web` |
| `featured` | 是否顯示於首頁精選區 |

作品頁通常不需要新增自訂 CSS；區塊的 responsive layout、線條、padding 與 primary 色彩都由 `CaseStudyBlocks.tsx` 統一管理。
