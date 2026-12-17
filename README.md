# flclash-anime-icons

FlClash / mihomo 客户端策略组二次元图标库：10 个策略组 × 3 种画风，全部 512×512 PNG，通过 jsDelivr 直链拉取，配合覆写脚本一键生效，不动原订阅。

## 画风

| 画风 | 目录 | 说明 |
|---|---|---|
| capsule | `icons/capsule/` | 胶囊眼极简 2D，纯黑底，小尺寸识别度最高 |
| watercolor | `icons/watercolor/` | 手绘水彩涂鸦，白底马卡龙 |
| crayon | `icons/crayon/` | 粗蜡笔涂鸦，白底潦草线 |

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

## 直链

```
https://cdn.jsdelivr.net/gh/Starlevin/flclash-anime-icons@main/icons/<style>/<file>.png
```

备用：`https://raw.githubusercontent.com/Starlevin/flclash-anime-icons/main/icons/<style>/<file>.png`

组名 → 文件名映射见 [icons.json](icons.json)。

## 接入（FlClash / Bettbox 覆写）

把 [flclash-override.js](flclash-override.js) 的内容粘贴到客户端的覆写脚本里，绑定到目标订阅即可。脚本顶部 `STYLE` 变量切换画风：`"capsule"` / `"watercolor"` / `"crayon"`。
