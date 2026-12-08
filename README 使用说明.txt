小云雀画布 · Electron 本地版
============================

当前版本
--------
这是 Electron 桌面应用，主进程提供本机静态服务并加载本地 index.html / assets。登录和演示节点仍使用本地 mock；画布编辑数据沿用原有 localStorage + IndexedDB。

启动
----
- macOS：打开 dist/小云雀画布-1.0.0-arm64.dmg 安装应用。当前构建未签名；首次打开可在 Finder 中右键应用并选择“打开”。
- 从源码启动：在本文件夹执行 npm install，再执行 npm start。
- macOS 启动脚本：双击“启动画布.command”。
- Windows 启动脚本：双击“启动画布.bat”；构建命令为 npm run build:win。

PixVerse
--------
- 需要在本机安装 PixVerse CLI，并由用户在终端完成 pixverse auth login。应用不保存账号、token 或密钥。
- 当前核对版本为 PixVerse CLI 1.4.26；capabilities 快照已用当前 CLI 刷新：视频 25 个模型（默认 V6），图片 18 个模型（默认 GPT Image 2.5 Flare）。画布运行时仍直接向 CLI 读取模型清单。
- 已按用户授权在终端各生成一次 Wan 3.0 视频和 Nano Banana 2 图片，均启用 Relax、数量为 1；两次成功，测试前后账户积分未变化。禁止再做额外生成测试。
- Nano Banana 2、Nano Banana 2 Lite、Nano Banana、Nano Banana 2.1 开启 Relax 时为零积分；当前动态模型数据已附零积分元数据。只有 Nano Banana 2 做过一次 CLI 实测，其余三款不单独测试。
- 画布的完整 submit_run 到 PixVerse 生成桥接仍未完成；请勿把当前构建视为可生成版本。
- PixVerse account info / usage 的只读返回结构已核对，但余额与实际费用尚未接入画布界面；usage 记录缺少分辨率、时长等字段，不能据此推算其他组合的费用。
- 生成结果播放链接、asset ID、固定到本地下载和本地结果持久化尚未运行验证。

文件引用
--------
拖拽 file.path 的本地短路已接入上传 SDK：仅拖拽且能读取真实本地路径的文件走路径登记；文件选择器和粘贴流程保留原路径。`get_upload_sign` 会明确拒绝云端上传，本地 `asset/create_v2` 返回所需的本地媒体元数据。代码尚未完成实际拖拽、播放、无上传请求、访达改名、应用改名、删除及重启播放验收。

风格库面板实际调用 `/api/web/v1/novel_style_category_list` 与 `/api/web/v1/novel_style_list`；本地 mock 按组件校验返回 `data.list`，只列规范确认的“半写实精致 CG 渲染”和“无风格”，未补造其他样式。另保留不同界面使用的 `get_marketing_video_visual_styles` 响应。mock 只截获 `api` / `passport` 路径，并覆盖 `xyq.jianying.com` 与 `xiaoyunque.com` 两种官方域名，主进程仍阻止外部请求。

已知限制
--------
- 这是用于本地演示的静态画布，不是真实小云雀项目。
- 连续三次冷启动、完整 Console / 网络抓包、Windows x64 包和文件引用验收尚未通过。
- PixVerse 生成会访问 PixVerse 服务；本轮的两次授权 CLI 生成已完成。画布内生成尚未接通。
