import type { Metadata } from "next";
import { CaseCover, CaseHero, CaseSection, CaseStudyShell, FlowSteps, MediaGallery, NumberedList, PrincipleGrid, ProcessSection, ProjectDeck, ToolList } from "../../components/CaseStudyBlocks";
import mazeImage from "@/public/assets/maze.jpg";
import mazeDetectingImage from "@/public/assets/maze-detecting.png";
import mazeRaisingImage from "@/public/assets/maze-raising.png";
import mazeBreadboardImage from "@/public/assets/maze-breadboard.png";
import mazeDriverImage from "@/public/assets/maze-driver.png";
import mazeWebImage from "@/public/assets/maze-web.jpg";
import mazePlayImage from "@/public/assets/maze-play.jpg";
import mazeCoilImage from "@/public/assets/maze-coil.jpg";
import mazeCircuitImage from "@/public/assets/maze-circuit.jpg";
import mazeWiringImage from "@/public/assets/maze-wiring.jpg";
import mazeSensingImage from "@/public/assets/maze-sensing.jpg";
import mazeDemoImage from "@/public/assets/maze-demo.jpg";
import mazeDeckImage from "@/public/assets/maze-deck.jpg";

export const metadata: Metadata = { title: "Maze", description: "牆會隨回合升降的 5×5 實體迷宮：以銅箔感測棋子位置、自製電磁鐵控制升降牆，並由瀏覽器執行遊戲規則。" };

const meta = [
  { label: "我的角色", value: "電路接線與 Arduino 韌體" },
  { label: "方法", value: "電路模擬、快速原型、分段測試、系統整合" },
  { label: "成果", value: "可實際遊玩的 5×5 實體迷宮，搭配同步的網頁介面" },
];

export default function MazeCaseStudy() {
  return <CaseStudyShell>
    <CaseHero label="Making Devices Final Project / 3-person team" title="Maze" subtitle="牆會隨著你的每一步升起或降下。難的不是找到路，而是算出什麼時候能過。" meta={meta} links={[
      { label: "觀看展示影片", href: "https://www.youtube.com/shorts/MvYGHHLdK58", primary: true },
      { label: "查看專案簡報", href: "/assets/maze.pdf" },
      { label: "開啟線上試玩版", href: "https://chilfox.github.io/maze/" },
    ]} />

    <CaseCover href="/work/maze" src={mazeImage} alt="組裝完成的 Maze 實體迷宮，棋子站在方塊上，旁邊的筆電顯示同步的遊戲畫面" />

    <CaseSection index="01 / CONCEPT" title={<>讓迷宮回應你，<br />而不只是等你走完。</>}>
      <p>傳統迷宮是靜止的，一旦解開就失去挑戰。Maze 是 Making Devices 課程的三人期末專案，我們想做一座牆會在遊玩途中升降的實體迷宮，讓路徑隨著玩家移動而改變。</p>
      <p>玩家用手移動棋子，每回合走到相鄰的一格，並在回合上限內抵達終點。四面可升降牆各有一套每四回合重複的升降規律；踩上觸發格，還會讓相連的牆升降對調。</p>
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
      { src: mazeDetectingImage, alt: "位置偵測原理圖：棋子底部的銅箔接通方塊上的兩片銅箔", caption: "位置偵測：棋子放上方塊後，底部的銅箔接通兩片銅箔，系統便偵測到這一格。", wide: true },
      { src: mazeRaisingImage, alt: "升降牆原理圖：線圈斷電時牆降下，通電時磁力互斥將牆推起", caption: "牆面升降：斷電時紙罩停在底座上，通電時線圈與磁鐵同極相斥，把牆推起。", wide: true },
      { src: mazeBreadboardImage, alt: "Arduino Nano、74HC4067 多工器與 74HC595 的麵包板接線圖", caption: "控制板接線：以 74HC4067 讀取 16 塊方塊，以 74HC595 輸出升降訊號。" },
      { src: mazeDriverImage, alt: "四路 MOSFET 線圈驅動電路的萬用板配置圖", caption: "線圈驅動板：四路 MOSFET 電路，各自控制一面升降牆。" },
      { src: mazeWebImage, alt: "線上試玩版的 3D 木質棋盤，紅色方塊為升起的升降牆", caption: "團隊製作的線上試玩版，沒有實體迷宮也能體驗相同玩法。" },
      { src: mazePlayImage, alt: "實體迷宮遊玩畫面，顯示剩餘回合與每面牆接下來的狀態", caption: "實體迷宮的網頁介面，顯示剩餘回合與每面牆接下來的狀態（圖為模擬模式）。" },
    ]} />

    <CaseSection index="03 / MY CONTRIBUTION" title={<>把棋子的一次落下，<br />接成牆的一次升降。</>}>
      <p>我負責電路接線與 Arduino 韌體，讓迷宮能穩定地知道棋子在哪裡，也能安全地推動每一面牆。</p>
      <NumberedList items={[
        { title: "位置偵測", text: "以 74HC4067 多工器輪流讀取 16 塊方塊，只用 5 支腳位；讀數穩定 35 毫秒後才回報，避免接觸不穩造成誤判。" },
        { title: "線圈驅動", text: "以 74HC595 擴充輸出，每面牆各有一路 MOSFET 電路，並用二極體吸收線圈斷電時的突波。" },
        { title: "安全限制", text: "牆升起時會持續耗電、線圈會發熱，因此韌體限制總電流 2 A、最長通電 2 分鐘；棋子站著的牆也不會升起。" },
        { title: "接線與除錯", text: "焊接驅動板、整理接線手冊，並把控制板、驅動板與迷宮本體接成完整系統。" },
      ]} />
      <ToolList tools={["Arduino Nano", "C++", "74HC4067", "74HC595", "MOSFET"]} />
    </CaseSection>

    <ProcessSection index="04 / PROCESS" columns={4} title={<>從磁力太弱的線圈，<br />到一座會動的迷宮。</>} items={[
      { title: "試做", text: "第一顆自製電磁鐵磁力太弱。改良線圈後，一週內成功讓機構上下移動。" },
      { title: "模擬", text: "先在線上模擬單顆線圈，再擴充成 16 顆的電路，確認控制方式可行。" },
      { title: "組裝", text: "焊接驅動電路，再把麵包板、萬用板與迷宮內的線路全部接起來。" },
      { title: "整合", text: "先測位置偵測，再測電磁鐵，最後讓實體迷宮與網頁介面同步運作。" },
    ]} />

    <MediaGallery items={[
      { src: mazeCoilImage, alt: "桌上的自製電磁鐵、三用電表與紙製方塊原型", caption: "11/17：第一次測試自製電磁鐵，磁力太弱，需要改良線圈。" },
      { src: mazeCircuitImage, alt: "裝有 Arduino Nano 的麵包板與數片焊接中的萬用板", caption: "12/07：以 Arduino Nano 與 74HC595 組裝控制電路。" },
      { src: mazeWiringImage, alt: "麵包板、驅動板與接線端子連接完成的電路", caption: "12/13：連接控制板、驅動板與電源分接端子。" },
      { src: mazeSensingImage, alt: "貼有銅箔的方塊排列在迷宮木框中", caption: "12/13：迷宮組裝後，以銅箔測試位置偵測。" },
      { src: mazeDemoImage, alt: "期末展示現場的 Maze 實體迷宮、筆電與電源供應器", caption: "12/15：期末展示，實體迷宮與網頁介面同步運作。", wide: true },
    ]} />

    <CaseSection index="05 / REFLECTION" title={<>硬體會出錯，<br />系統要留有餘地。</>}>
      <p>展示前一天，其中一面升降牆的線圈壞了。因為規則與關卡都在筆電上，團隊得以保留原本的硬體，把那面牆改成永遠降下，再重新產生一批適合的關卡。</p>
      <p>這個經驗讓我更重視軟硬體之間的分工：清楚的介面不只方便開發，也決定了原型遇到意外時，還能不能繼續被玩。</p>
    </CaseSection>

    <ProjectDeck index="06 / PROJECT DECK" src="/assets/maze.pdf" poster={mazeDeckImage} size="3 MB" title="Maze 期末專案簡報" />
  </CaseStudyShell>;
}
