# flclash-anime-icons

FlClash / mihomo 客户端策略组二次元图标库：40 个策略组 × 3 种画风（共 120 张 512×512 PNG），通过 jsDelivr / Raw 直链拉取，配合覆写脚本一键生效，不动原订阅。

## 画风

| 画风 | 目录 | 说明 |
|---|---|---|
| capsule | `icons/capsule/` | 胶囊眼极简 2D，纯黑底，小尺寸识别度最高 |
| watercolor | `icons/watercolor/` | 手绘水彩涂鸦，黑底马卡龙 |
| crayon | `icons/crayon/` | 粗蜡笔涂鸦，黑底潦草线 |

## 策略组一览（capsule 版预览）

| 组名 | 文件 | 预览 |
|---|---|---|
| 寒烨云 | hanyeyun.png | ![](icons/capsule/hanyeyun.png) |
| ChatGPT | chatgpt.png | ![](icons/capsule/chatgpt.png) |
| Gemini | gemini.png | ![](icons/capsule/gemini.png) |
| Muse | muse.png | ![](icons/capsule/muse.png) |
| Claude | claude.png | ![](icons/capsule/claude.png) |
| Pornhub | pornhub.png | ![](icons/capsule/pornhub.png) |
| Xvideos | xvideos.png | ![](icons/capsule/xvideos.png) |
| 日本 | japan.png | ![](icons/capsule/japan.png) |
| 台湾 | taiwan.png | ![](icons/capsule/taiwan.png) |
| 其他国家 | others.png | ![](icons/capsule/others.png) |
| 节点选择 | proxy.png | ![](icons/capsule/proxy.png) |
| 自动选择 | auto.png | ![](icons/capsule/auto.png) |
| 故障转移 | fallback.png | ![](icons/capsule/fallback.png) |
| 全局直连 | direct.png | ![](icons/capsule/direct.png) |
| 广告拦截 | reject.png | ![](icons/capsule/reject.png) |
| 漏网之鱼 | final.png | ![](icons/capsule/final.png) |
| 香港 | hongkong.png | ![](icons/capsule/hongkong.png) |
| 美国 | usa.png | ![](icons/capsule/usa.png) |
| 新加坡 | singapore.png | ![](icons/capsule/singapore.png) |
| 韩国 | korea.png | ![](icons/capsule/korea.png) |
| 英国 | uk.png | ![](icons/capsule/uk.png) |
| 德国 | germany.png | ![](icons/capsule/germany.png) |
| Grok | grok.png | ![](icons/capsule/grok.png) |
| Perplexity | perplexity.png | ![](icons/capsule/perplexity.png) |
| Copilot | copilot.png | ![](icons/capsule/copilot.png) |
| Cursor | cursor.png | ![](icons/capsule/cursor.png) |
| Midjourney | midjourney.png | ![](icons/capsule/midjourney.png) |
| Telegram | telegram.png | ![](icons/capsule/telegram.png) |
| YouTube | youtube.png | ![](icons/capsule/youtube.png) |
| Netflix | netflix.png | ![](icons/capsule/netflix.png) |
| Bilibili | bilibili.png | ![](icons/capsule/bilibili.png) |
| Disney+ | disney.png | ![](icons/capsule/disney.png) |
| Spotify | spotify.png | ![](icons/capsule/spotify.png) |
| TikTok | tiktok.png | ![](icons/capsule/tiktok.png) |
| Twitter | twitter.png | ![](icons/capsule/twitter.png) |
| Discord | discord.png | ![](icons/capsule/discord.png) |
| Google | google.png | ![](icons/capsule/google.png) |
| GitHub | github.png | ![](icons/capsule/github.png) |
| Apple | apple.png | ![](icons/capsule/apple.png) |
| Steam | steam.png | ![](icons/capsule/steam.png) |

## 直链

```
https://cdn.jsdelivr.net/gh/Starlevin/flclash-anime-icons@main/icons/<style>/<file>.png
```

备用：`https://raw.githubusercontent.com/Starlevin/flclash-anime-icons/main/icons/<style>/<file>.png`

组名 → 文件名映射见 [icons.json](icons.json)。

## 接入（FlClash / Bettbox 覆写）

把 [flclash-override.js](flclash-override.js) 的内容粘贴到客户端的覆写脚本里，绑定到目标订阅即可。脚本顶部 `STYLE` 变量切换画风：`"capsule"` / `"watercolor"` / `"crayon"`。
