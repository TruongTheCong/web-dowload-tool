export interface Tool {
  id: string;
  name: string;
  description: string;
  version: string;
  game: string;
  r2Key: string;
  size: string;
  icon: string;
  tags: string[];
  updatedAt: string;
}

// Thêm tool của bạn vào đây — r2Key là đường dẫn file trong R2 bucket
export const tools: Tool[] = [
  {
    id: "tool-1",
    name: "Auto Ngoa Long",
    description: "Tự động chiến đấu , tự động mua bảo vật",
    version: "1.0.0",
    game: "NgoaLong",
    r2Key: "NgoaLongBot.zip",
    size: "69.47 MB",
    icon: "🌾",
    tags: ["auto", "bot"],
    updatedAt: "2026-06-10",
  },
  // {
  //   id: "tool-2",
  //   name: "Damage Calculator",
  //   description: "Tính damage chính xác theo stat, class và buff. Hỗ trợ so sánh gear.",
  //   version: "1.5.0",
  //   game: "MapleStory",
  //   r2Key: "tools/maplestory-dmg-calc-v1.5.0.zip",
  //   size: "1.8 MB",
  //   icon: "⚔️",
  //   tags: ["calculator", "gear", "utility"],
  //   updatedAt: "2026-06-08",
  // },
  // {
  //   id: "tool-3",
  //   name: "Market Scanner",
  //   description: "Scan giá auction house theo thời gian thực, cảnh báo khi có deal tốt.",
  //   version: "3.0.2",
  //   game: "Lost Ark",
  //   r2Key: "tools/lostark-market-scanner-v3.0.2.zip",
  //   size: "6.1 MB",
  //   icon: "📊",
  //   tags: ["market", "auction", "scanner"],
  //   updatedAt: "2026-06-12",
  // },
  // {
  //   id: "tool-4",
  //   name: "Roster Tracker",
  //   description: "Theo dõi tiến độ roster, nhắc nhở daily/weekly content cho mọi nhân vật.",
  //   version: "1.2.0",
  //   game: "Lost Ark",
  //   r2Key: "tools/lostark-roster-tracker-v1.2.0.zip",
  //   size: "2.9 MB",
  //   icon: "📋",
  //   tags: ["tracker", "roster", "daily"],
  //   updatedAt: "2026-06-05",
  // },
  // {
  //   id: "tool-5",
  //   name: "Macro Suite",
  //   description: "Bộ macro tổng hợp, config bằng file JSON, hỗ trợ hotkey tùy chỉnh.",
  //   version: "4.1.0",
  //   game: "Ragnarok Online",
  //   r2Key: "tools/ro-macro-suite-v4.1.0.zip",
  //   size: "3.5 MB",
  //   icon: "🎮",
  //   tags: ["macro", "automation"],
  //   updatedAt: "2026-06-11",
  // },
];

export function getToolById(id: string): Tool | undefined {
  return tools.find((t) => t.id === id);
}
