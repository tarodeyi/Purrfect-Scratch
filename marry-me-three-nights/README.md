# 请和我结婚吧 · 三夜

## Loopit 项目入口

**推荐入口：** `index.html`（模块化离线版本）。导入整个 `marry-me-three-nights/` 目录，不能只导入 HTML。该版本通过 import map 加载仓库内的 `src/` 与 `vendor/` 文件，运行时不访问 CDN 或其他外部资源。

**单文件备用入口：** `standalone.html`，包含相同游戏的完整 CSS、游戏模块及 Three.js r186，适用于需要单 HTML 文件的导入流程。

## 游戏内容

- 三夜主题：江南喜堂、钟楼教堂、京都町屋
- 每夜收集婚戒、捧花和铜钥匙，并在午夜倒计时结束前找到出口
- 随机房间布局、家具障碍、寻路移动、新娘追逐与被捕特写
- 鼠标/触屏点地移动；支持方向键和 WASD
- 暂停、声音开关、重试与三夜结局
- 场景几何、角色、贴图及音效由程序生成，无需额外图片或音频资源

## 文件结构

```
marry-me-three-nights/
├── index.html             # 推荐入口：本地模块导入
├── standalone.html        # 完整单文件备用入口
├── src/
│   ├── main.mjs            # 游戏主流程、渲染循环与输入
│   ├── art.mjs             # 场景和角色美术
│   ├── kit.mjs             # Three.js 几何/材质工具
│   ├── room.mjs            # 三夜主题、关卡生成和寻路
│   ├── portrait.mjs        # 新娘近景特写
│   ├── sound.mjs            # 本地合成音效
│   └── style.css            # 界面样式
└── vendor/
    ├── three.module.js     # Three.js r186 ES module
    ├── three.core.js       # Three.js r186 core
    └── LICENSE             # Three.js MIT license
```

## 本地运行

请通过本地 HTTP 静态服务器打开 `index.html`，不要直接用 `file://` 打开 ES modules。Loopit 导入时应递归包含 `src/` 和 `vendor/`。

## Three.js 版本

Three.js r186；依赖文件随项目提供。游戏运行不需要 npm 安装、CDN、外部图片或音频文件。
