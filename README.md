# 终断官网 · 系列游戏与世界观

**当前入口**：[线上](https://bosscall.github.io/trenches-conflict/) / [本地成品](Public/index.html) / [世界观](Public/world.html) / [《冲突》](Public/conflict.html)。2026-12-21 主站已切到系列门户。下方旧版 dist、15 文件构建及下载状态仅作历史记录，不是当前发布流程；不要再用旧 dist 覆盖站点。备用 Sites 非本次发布目标版本。

- 发布使用独立仓库 bosscall/trenches-conflict 的 main 根目录，基线以最新远端为准。正式网页限 public-files.json 列出的 20 项；保留仓库 README。不要上传工具、证据、游戏源码、内部 Wiki 或更新签名材料。
- 在干净的发行仓库临时检出目录上运行：`py -B Series/build.py "E:\ai work\游戏\wiki\终断：大联合军\网页版" "发行库检出目录"`。脚本只从网页版提取正文及群像，生成 world.html，复制 Series 的首页和三语资源；复核公开范围、所有草案标识、剧情遮挡、是否出现内部信息后再发布。上游变化要人工复审，不自动推送。新增作品修改 Series/index.html 的 collection、Series/series.js 的翻译，并按需更新白名单。只改《冲突》发布信息时，改 conflict.html 和对应脚本、校验脚本，不要把游戏页重新写入根 index.html。
- 本机测试 `py -B Series/preview.py "发行库检出目录"`，另运行 `py -B Series/verify.py "打印的完整URL" "证据目录"`。发布后 URL 换为主站复验；下载版本和指南条数检查随版本维护。证据见 [TFEPortal](../Evidence/TFEPortal/result.json)。回退使用 git revert 23d1357 生成新提交，先预览再按授权推送；不得强推。网站变更不需要重编游戏或重发客户端。

## 2026-12-24｜世界观维护

- 基线 23d1357 → 50daf11，仅 world.html。仍从独立发行库最新 main 干净检出；上方构建命令末加 `--world-only` 可只生成该页。不得直接编辑线上生成物。回退本轮仅在核差异、获授权后对 50daf11 执行 git revert，保留后续更新。
- 第一卷正文在 Series/chronicle.{zh,en,ru}.txt，章节键三语一致，关联在 reader.py；第二卷沿用原网页版，经 build.py、reader.py 筛选修订。dispatch.html 为独立草案，reader.css / reader.js / indexer.js 内联进成品。英文、俄文正文仅第一卷，第二卷中文。不要删原经文和剧透门。
- 预览及公网各跑原 verify.py 和同参数的 verify_reader.py；复核 hash、只改世界观、更新 Public/world.html 及 public-files.json。验收与私有取舍在 ../Evidence/TFEArchive，不进发布仓。

## 历史：《终断：冲突》官网、玩家 Wiki 与《麦浪》

- 双击 [dist/index.html](dist/index.html) 即可本机预览，无框架、无须开服务。游戏本机正式入口仍为 [Play.cmd](../Play.cmd)。
- [dist/wallpaper.html](dist/wallpaper.html)：空格播放／暂停，F 全屏，H 隐藏控制栏，移动鼠标恢复。切出页面或滚出首屏自动暂停；系统减少动态效果时默认静止。网页引用相邻的 assets、CSS 和 JS，不能单独拷贝 HTML。
- [Conflict-Wheat-Loop.mp4](Conflict-Wheat-Loop.mp4) 是单文件静音循环版，12 秒、30 fps、1920×1080，取自 1670×941 原画，并非新增原生高清细节。未改 Windows 壁纸或 UE 主菜单。
- 页面文案和更新日志在 dist/index.html；可搜指南、阵营、补丁适用版本在 dist/app.js。仅人工整理玩家内容，不批量同步内部 Wiki。动效在 dist/wind.js：麦田按景深分带变形，固定头盔、上身、远景；不依赖网络。本机预览与公开版分开。

## 维护与更新

1. 地图刷新：在本目录运行 `py -3 -B -X utf8 prepare.py`，从项目内六份布局重建 dist/arenas.js，忽略地板，只表示固定物体。
2. 版本刷新：先核验正式安装、完整包和补丁、升级基线，产出含 verification.json 的独立包目录。运行 `py -3 -B -X utf8 prepare.py "..\Candidates\DedicatedP49\Packages\Hub49-Lean1GH-20261214"`，更新时替换最后一级目录。使用正常 Python，不开启 -O。脚本比对本机程序、包摘要、启动器及发行版本，生成 dist/release.js 和目录外的 local-only.js。手动核对新版本说明、补丁适用范围、实际启动和下载。失败时不得发布。
3. 本机文件模式从 local-only.js 获得相对路径，用于私下核验 ZIP 和 7z（两者解压后逐文件相同）。增量包只交由更新器处理；HTTP 模式不加载它。**不把 Website 根目录、私人包、后台、Wiki 源文件或开服配置当成网站传出去**。目录隔离比前端隐藏更重要。dist 仅作本地核验；正式网站只能用下述 Public 白名单。
4. 公网下载默认关闭。按 [发包规则](../AGENTS.md) 确认音频、图片等授权、公开包与本机一致、批准公开发布后，再上传已核验的公开文件；以下仅适用于本地预演，正式开放要另改 build-public.py 的发行信息并重验公开产物。在 dist/public-links.js 设 `window.publicRelease={full:{url:"HTTPS完整包地址",sha:"对应小写SHA256"},solid:{url:"HTTPS高压缩版地址",sha:"对应小写SHA256"}};`。页面只接受 HTTPS 且配置摘要与 release.js 一致的链接；这不代替下载后实际验哈希。撤下链接改回 null，已发文件需另行下架。
5. 维护工具见 [Lean49](../Candidates/DedicatedP49/Tools/Lean49/README.md)。回归：检查桌面和窄屏，搜索 F5，切换阵营，放大六图，点两个包下载比对 SHA-256；仅以 dist 为根在回环 HTTP 检查未批准时不生成下载链接。验收记录在 [公开房目录与专用服务端](<../../游戏/wiki/终断：冲突/05-技术与发行/公开房目录与专用服务端.md>)。



## 公开官网（不含客户端）

- [GitHub 发行仓库](https://github.com/bosscall/trenches-conflict) 独立于游戏工程，main 根目录发布 [官网](https://bosscall.github.io/trenches-conflict/)。只能提交 Public 下 public-files.json 列明的 15 个文件，保留既有 README。清单本身在 Public 外，不提交。不可把工程的 Git 历史推到公开库。
- 在已登记的临时区用 esbuild 0.25.12 的 Windows 可执行文件构建：`py -3 -B -X utf8 build-public.py "esbuild.exe的绝对路径"`。构建后检查 public-files.json、网页文案和图片；浏览器执行的 HTML、压缩样式、脚本和图片必然可见。不得上传 UE 工程、签名材料、更新器源码、私测文件和内部 Wiki。
- `py -3 -B -X utf8 verify-public.py "证据目录"` 按仓库子路径作桌面和手机预览。上线后末尾加 online 再测。公开下载尚未开放。回退网站用上一版已核验文件做新提交；不要强推，不动发行包和游戏安装。
## 当前《冲突》发行

- 当前公开客户端：v0.1.49010 · Hub49-ConflictLatest，协议 49。
- GitHub 发行：https://github.com/bosscall/trenches-conflict/releases/tag/v0.1.49010，下载附件为 Conflict-Hub49-ConflictLatest-49010-Client-Win64.zip。
- 包 SHA-256：0fe7c78e4e23ddf76ce028271550e228e35db998c77c1b4ab8811152bd38f7a8。公开附件不含源码、证据或专服管理文件。
- 发布证据：../Candidates/Balance49/Evidence/TFEPortal/Publish49010.json。
