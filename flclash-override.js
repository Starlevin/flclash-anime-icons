// FlClash / Bettbox 覆写脚本：给策略组换上二次元图标（不动原订阅的节点与分流）
// 图标库：https://github.com/Starlevin/flclash-anime-icons
// STYLE 可选："capsule"（胶囊眼极简）/ "watercolor"（水彩涂鸦）/ "crayon"（蜡笔涂鸦）
const STYLE = "capsule";

function main(config) {
  const BASE = "https://raw.githubusercontent.com/Starlevin/flclash-anime-icons/main/icons/" + STYLE + "/";
  const map = {
    "寒烨云": "hanyeyun",
    "ChatGPT": "chatgpt",
    "Gemini": "gemini",
    "Muse": "muse",
    "Claude": "claude",
    "Pornhub": "pornhub",
    "Xvideos": "xvideos",
    "日本": "japan",
    "台湾": "taiwan",
    "其他国家": "others",
    "节点选择": "proxy",
    "自动选择": "auto",
    "故障转移": "fallback",
    "全局直连": "direct",
    "广告拦截": "reject",
    "漏网之鱼": "final",
    "香港": "hongkong",
    "美国": "usa",
    "新加坡": "singapore",
    "韩国": "korea",
    "英国": "uk",
    "德国": "germany",
    "Grok": "grok",
    "Perplexity": "perplexity",
    "Copilot": "copilot",
    "Cursor": "cursor",
    "Midjourney": "midjourney",
    "Telegram": "telegram",
    "YouTube": "youtube",
    "Netflix": "netflix",
    "Bilibili": "bilibili",
    "Disney+": "disney",
    "Spotify": "spotify",
    "TikTok": "tiktok",
    "Twitter": "twitter",
    "Discord": "discord",
    "Google": "google",
    "GitHub": "github",
    "Apple": "apple",
    "Steam": "steam"
  };
  for (const g of (config["proxy-groups"] || [])) {
    const f = map[g.name];
    if (f) g.icon = BASE + f + ".png";
  }
  return config;
}
