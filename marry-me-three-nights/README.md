# 请和我结婚吧 · 三夜

## Loopit 导入

请使用 `marry-me-three-nights/index.html` 作为入口。该文件是单文件可运行构建：CSS、Three.js r186 及游戏 ES modules 均已内嵌为 data modules，不依赖运行时 CDN 或外部 JS 文件。导入时保留整个 HTML 内容，不要删除 import map 或 module entry script。

## 游戏玩法

每夜找齐婚戒、捧花和铜钥匙，再走到后墙亮灯的出口。点地板或信物会自动寻路，也可用方向键或 WASD 移动。Esc 暂停或继续，切到其他窗口会暂停追逐。被抓后出现对应新娘的近景，可按 Esc 或“跳过”进入结果页。

| 关卡 | 场景 | 午夜倒计时 | 新娘苏醒 |
| --- | --- | --- | --- |
| 第一夜 | 江南喜堂与红盖头新娘 | 82 秒 | 8 秒 |
| 第二夜 | 钟楼教堂与白纱新娘 | 73 秒 | 6 秒 |
| 第三夜 | 京都町屋与白无垢新娘 | 65 秒 | 5 秒 |

每次开局及重试都会重新布置家具、门和信物。失败只需重试当夜，连续通过三夜可看到结局。

## 源码结构

`index.html` 是 Loopit 友好的单文件入口，包含内嵌 CSS、Three.js r186 与运行时模块。原始可维护模块仍保留在 `src/`：`main.mjs` 管理舞台与主流程，`room.mjs` 管理主题、关卡生成与寻路，`art.mjs` 绘制微缩房间与角色，`portrait.mjs` 绘制被捕近景，`sound.mjs` 合成配乐与音效，`style.css` 管理界面。

## Three.js

Three.js r186 已内嵌在单文件入口中；`vendor/LICENSE` 提供 MIT 许可证文本。无需运行时 CDN 请求。
