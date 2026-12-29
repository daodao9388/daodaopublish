# 刀刀发布站

个人游戏发布与交流站。**完全独立源码，不依赖任何外部托管平台或分享码**，与游戏文件仓库分离。

## 目录结构

- `server.js` / `package.json`：零依赖 Node.js 服务（可选，用于动态后台、留言与访问统计）
- `public/`：前台与后台全部静态资源（首页、独立日志页、管理后台、游戏3、小岛产物、图片）
- `public/data/state.json`：前台静态数据快照（无密码、无访客 IP），供纯静态部署使用
- `island-src/`：「刀刀的小岛」Astro 源码（站点地址默认 `https://daodaopublish.pages.dev`，可用 `SITE_URL` 覆盖）
- `data/`：运行时数据目录，`db.json` 由服务自动生成，已加入 `.gitignore`（含后台密码哈希与访客 IP，勿提交公开仓库）

## 部署到 Cloudflare Pages（daodaopublish.pages.dev）

1. 连接本仓库，构建命令留空，构建输出目录填 `public`。
2. **纯静态即可完整展示**：首页、游戏/工具下拉菜单、独立日志页、更新日志、打赏二维码、网盘下载、留言展示、游戏3全屏游玩、刀刀的小岛均正常工作；前台优先调用 `/api/state`，静态环境下自动回退到 `public/data/state.json`。
3. 更新静态内容：编辑 `public/data/state.json`，或运行 Node 服务在后台编辑后重新导出。
4. **后台管理 / 提交留言 / 访问统计** 需要动态 API：纯静态 Pages 不包含这些能力。若需要完整后台，请选择下列任一方式：
   - 将 `server.js` 以 Node 服务部署到任意 VPS / Render / Fly.io / Railway（后台功能完整，与 Cloudflare Pages 无关）；
   - 或将 `server.js` 的 API 迁移到 Cloudflare Workers + D1/KV。

## 本地运行（含完整后台）

```bash
node server.js
```

默认监听 3000 端口（可用 `PORT` 环境变量覆盖）。首次启动会自动生成 `data/db.json`，后台入口为 `/admin.html`。

## 外部资源说明

页面仅在游戏介绍、视频播放和网盘下载处引用公开第三方链接（哔哩哔哩、百度网盘），无其他平台绑定。
