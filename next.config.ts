import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 圖片以靜態匯入，檔名含內容雜湊，可以長時間快取
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
