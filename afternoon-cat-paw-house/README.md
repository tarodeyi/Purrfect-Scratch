# 午后猫爪屋 · 本地改进版 v1.0

解压整个文件夹，用 Chrome 或 Edge 打开 `index.html` 即可试玩。Windows、macOS 都可直接从文件打开。也可以在本目录运行 `python -m http.server 8793 --bind 127.0.0.1`，再访问 `http://127.0.0.1:8793`。文件模式与本地服务各有独立存档。请保持入口路径或服务端口一致。

## 怎么玩

点「进猫屋」，点地板让橘猫散步，点屋里的玩具让它走过去。想直接摸材质，可点「抓纸板」「捏气泡」，或从「全部玩具」打开九格抽屉。拖动瓦楞纸板，能看到三道连续抓痕；气泡可单点，也可扫过一排。一张气泡膜有 80 颗。玩具用完会自动换新，也可手动点「换新」。呼噜值、玩具使用情况和音量设置都保存在本浏览器。

## 给下一位开发者

这个本地版以用户提供的 Purrfect Scratch 第 20 版可玩构建为底稿。原来的橘猫封面、正面、迈步和背面姿势，以及九种玩具的原始缩略图均随包提供。旧引擎由可玩构建提取、重新排版，并对主要入口做了命名。以下文件是本地版的直接编辑入口。

| 文件 | 从哪里改 |
| --- | --- |
| `index.html`、`src/start.js` | 页面、封面、控件和启动。全部脚本使用普通 script 标签，可直接离线加载。 |
| `src/atelier.js` | 纸板和气泡膜的独立近景。背景用 `backdrop`，纸纹与蜂窝用 `paper`，完整和塌陷的气泡用 `bubbles`，猫爪用 `paintWrist`。画面与触点都由 `layout` 和 `pick` 换算。 |
| `src/cottage.js` | 九种玩具、房间、其他七种材质的三维近景、程序化音频与存档。搜 `stations`、`enterToy`、`applyMaterialContact`、`checkRenewal`、`startAudio`、`saveProgress`。 |
| `src/studio.css` | 本地版手机全高布局、安全区、呼噜条、按钮、玩具抽屉和主题色。 |
| `src/cottage.css` | 原猫屋与设置面板的基础样式。`studio.css` 在其后加载。 |
| `assets/` | 绘本封面与三张透明橘猫姿势图。九个玩具实物图放在 `assets/toys/`。 |

存档键为 `purrfect-atelier-local-v1`。纸板抓痕保存为材质坐标，窗口缩放后仍能重画。两款重点近景沿用同一套命中、积分、音量和换新规则；调整难度和计分时请从 `cottage.js` 入手。要微调近景美术或动作时，可单独改 `atelier.js`。单指抓挠或按压，双指缩放；桌面可滚轮缩放。调试建议用独立浏览器配置，避免覆盖自己的存档。


## GitHub / Loopit import

This package is self-contained and uses relative asset paths. The game entry point is `index.html`. Import the ZIP as one project folder, extract it, and preserve the `assets/` and `src/` directories. Do not rebuild the game from scratch or replace its interactions with a mockup.

### Asset optimization

The original PNG artwork has been converted to high-quality WebP at dimensions suitable for the 400 × 580 / mobile portrait game viewport. Image references were updated accordingly; gameplay source logic is otherwise preserved.
