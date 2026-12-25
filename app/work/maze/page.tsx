import type { Metadata } from "next";
import { CaseCover, CaseHero, CaseSection, CaseStudyShell, FlowSteps, MediaGallery, NumberedList, PrincipleGrid, ToolList } from "../../components/CaseStudyBlocks";

export const metadata: Metadata = { title: "Maze", description: "牆會隨回合升降的 5×5 實體迷宮：以銅箔感測棋子位置、自製電磁鐵控制升降牆，並由瀏覽器執行遊戲規則。" };

const meta = [
  { label: "我的角色", value: "電路接線與 Arduino 韌體、筆電端控制程式、實體迷宮操作介面" },
  { label: "方法", value: "實體運算、軟硬體協定設計、模擬測試、系統整合" },
  { label: "成果", value: "5×5 實體迷宮原型、瀏覽器控制介面與線上試玩版" },
];

export default function MazeCaseStudy() {
  return <CaseStudyShell>
    <CaseHero label="Interactive Device Course / 3-person team" title="Maze" subtitle="牆會隨著你的每一步升起或降下。難的不是找到路，而是算出什麼時候能過。" meta={meta} links={[
      { label: "開啟線上試玩版", href: "https://chilfox.github.io/maze/", primary: true },
    ]} />

    <CaseCover src="/assets/maze.jpg" alt="Maze 的 3D 棋盤畫面，棋子位於兩面降下的升降牆之間" caption="線上試玩版的棋盤，關卡與實體迷宮原本的示範關卡相同。" />

    <CaseSection index="01 / CONCEPT" title={<>讓迷宮回應你，<br />而不只是等你走完。</>}>
      <p>Maze 是互動裝置課程的三人期末專案。玩家用手移動棋子，每回合走一格，從起點走到終點。迷宮裡有四面可升降牆，會依照各自的規律升起或降下；踩上觸發格，還會讓相連的牆升降對調。</p>
      <p>玩家每回合都必須移動，不能停在原地。想等一面牆降下，就得刻意繞路來消耗回合，因此時間本身也成為謎題的一部分。</p>
    </CaseSection>

    <PrincipleGrid items={[
      { title: "觀察", text: "牆的規律與觸發格的連結不會直接說明，玩家要從每次升降中找出來。" },
      { title: "等待", text: "每一步都會推進時間，走開再走回來也是一種策略。" },
      { title: "觸發", text: "踩上觸發格會反轉相連的牆，一步同時改變好幾條路。" },
    ]} />

    <CaseSection index="02 / SYSTEM" title={<>硬體感知與動作，<br />規則留在筆電。</>}>
      <p>每塊可以走的方塊上有兩片分開的銅箔，棋子底部的銅箔會把它們接通，系統就知道棋子放在哪裡。升降牆則是一個輕量紙罩，內側的磁鐵與自製電磁鐵互斥：通電時升起，斷電後靠重力落下。</p>
      <p>微控制器只回報感測結果並控制線圈，所有遊戲規則都在筆電上執行。更換關卡或調整玩法時，不必重新燒錄韌體。</p>
      <FlowSteps items={[
        { title: "放下棋子", text: "銅箔接通，多工器讀出是哪一塊方塊" },
        { title: "計算回合", text: "筆電判斷移動是否合法，算出每面牆的新狀態" },
        { title: "牆面升降", text: "Arduino 驅動電磁鐵，迷宮改變形狀" },
      ]} />
    </CaseSection>

    <MediaGallery items={[
      { src: "/assets/maze-structure.png", alt: "Maze 實體構造側視圖，包含棋子、固定牆、升起與降下的升降牆及控制電路", caption: "實體構造示意：通電時線圈推起紙罩，斷電時紙罩落下，成為可以走的格子。", wide: true },
      { src: "/assets/maze-breadboard.png", alt: "Arduino Nano、74HC4067 多工器與 74HC595 的麵包板接線圖", caption: "控制板接線：以 74HC4067 讀取 16 塊方塊，以 74HC595 輸出升降訊號。" },
      { src: "/assets/maze-driver.png", alt: "四路 MOSFET 線圈驅動電路的萬用板配置圖", caption: "線圈驅動板：四路 MOSFET 電路，各自控制一面升降牆。" },
    ]} />

    <CaseSection index="03 / MY CONTRIBUTION" title={<>把棋子的一次落下，<br />接成牆的一次升降。</>}>
      <p>我主要負責硬體與軟體之間的連接：從接線、韌體到玩家實際看見的操作畫面，讓實體棋子和螢幕上的遊戲保持同步。</p>
      <NumberedList items={[
        { title: "接線與韌體", text: "整理完整接線手冊並撰寫 Arduino 韌體，處理接觸消抖、位置回報與線圈輸出。" },
        { title: "安全保護", text: "由韌體限制總電流與通電時間；棋子站著的牆不會升起，避免把棋子頂開。" },
        { title: "實體迷宮操作介面", text: "以 Web Serial 讓瀏覽器直接連接 Arduino，引導擺放方塊，並即時顯示棋子真正的位置。" },
        { title: "模擬模式", text: "沒有硬體時也能模擬控制器的回應，先測試完整流程，再接上實體迷宮。" },
      ]} />
      <ToolList tools={["Arduino Nano", "C++", "74HC4067", "74HC595", "TypeScript", "React Three Fiber", "Web Serial"]} />
    </CaseSection>

    <MediaGallery items={[
      { src: "/assets/maze-placement.jpg", alt: "實體迷宮的方塊擺放圖與通道對照表", caption: "開始前，畫面會依關卡列出每塊方塊該放在哪一格。" },
      { src: "/assets/maze-play.jpg", alt: "實體迷宮遊玩畫面，顯示剩餘回合與每面牆接下來的狀態", caption: "遊玩時同步顯示棋盤、剩餘回合與升降牆接下來的狀態（圖為模擬模式）。" },
    ]} />

    <CaseSection index="04 / REFLECTION" title={<>硬體會出錯，<br />所以系統要留有餘地。</>}>
      <p>預定展示的前一天，其中一面升降牆的線圈壞了。因為規則與關卡都在筆電上，團隊得以保留原本的硬體，把那面牆改成永遠降下，再重新產生一批適合的關卡。</p>
      <p>這個經驗讓我更重視軟硬體之間的分工：清楚的介面不只方便開發，也決定了原型遇到意外時，還能不能繼續被玩。</p>
    </CaseSection>
  </CaseStudyShell>;
}
