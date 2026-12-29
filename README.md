# 刀刀发布站

个人游戏发布与交流站（独立项目，与游戏文件仓库分离）。

## 目录结构

- `server.js` / `package.json`：零依赖 Node.js 服务（静态托管 + 后台 API + 留言/访问统计）
- `public/`：前台与后台全部静态资源（首页、独立日志页、管理后台、游戏3、小岛产物、图片）
- `island-src/`：「刀刀的小岛」Astro 源码
- `data/`：运行时数据目录，`db.json` 由服务自动生成，已加入 `.gitignore`（含后台密码哈希与访客 IP，勿提交公开仓库）

## 本地运行

```bash
node server.js
```

默认监听 3000 端口（可用 `PORT` 环境变量覆盖）。首次启动会自动生成 `data/db.json`。

## 部署到 Cloudflare Pages（daodaopublish.pages.dev）

1. 在 Cloudflare Pages 中连接本仓库，构建命令留空，构建输出目录填 `public`。
2. 静态内容（首页、日志页、游戏3、小岛、图片）可直接发布。
3. 后台登录、留言提交与访问统计依赖 `server.js` 的动态 API；若需要完整后台功能，请另外以 Node 服务方式部署（或迁移到 Cloudflare Workers / D1）。
4. 若通过网关访问（如 WorkBuddy 分享链接带 `sharecode`），页面已内置 sharecode 透传兼容逻辑。
