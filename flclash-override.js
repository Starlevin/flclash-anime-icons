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
    "其他国家": "others"
  };
  for (const g of (config["proxy-groups"] || [])) {
    const f = map[g.name];
    if (f) g.icon = BASE + f + ".png";
  }
  return config;
}
