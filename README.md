# c-interface｜因特菲斯官网

重庆因特菲斯信息技术有限公司的官方网站。使用 React 和 Vite 构建，包含公司介绍、能力与案例、联系方式和地图。首页以 16-bit 像素风呈现，桌面上的 Bash 风格终端是浏览器内的交互演示，不执行真实系统命令。

- 官网：[coci.uk](https://coci.uk/)

## 本地开发

需要 Node.js 22.13+，以及 npm（Astryx CLI 的最低版本要求）。

```bash
npm ci
npm run dev
```

打开终端提示的本地地址。执行以下命令可构建并预览生产版本：

```bash
npm run build
npm run preview
```

构建输出在 `dist/`。运行 `npm test` 会重新构建并检查三语页面、资源、搜索元数据、站点地图和旧语言链接。

## 内容和语言

- `src/i18n.js`：语言路径、文案、页面标题和摘要。简体中文使用 `/`，繁体中文使用 `/zh-tw/`，英文使用 `/en/`。
- `src/cases.js`：案例入口。
- `src/contact.js`：公司邮箱、联系地址和地图配置。
- `src/Workstation.jsx`、`src/terminal.js`：首页终端与内置演示命令。
- `src/ConnectionGraph.jsx`：可选中的数字线路节点与数据流动画。
- `src/lab.js`：实验室跳转到个人博客；未来绑定 blog.coci.uk 后仅需更新该 URL。

## AI 辅助界面开发

项目在 React + Vite 上使用 Astryx 作为通用组件设计系统，自定义像素书房、终端、数字线路继续使用 CSS 和 SVG。项目内 CLI 固定版本，从本地精确查询需要的组件和示例：

```bash
npm run astryx -- component Button --detail brief
npm run astryx -- search layout
npm run astryx -- doctor
```

`AGENTS.md` 包含项目约定及 Astryx 查询工作流。仅按需读取组件文档，避免将全量组件参考放入 AI 上下文。CLI 的开发依赖使用固定的 htmlparser2 安全版本覆盖；升级 Astryx 时需复核该覆盖是否仍有必要。

## 搜索与预渲染

`npm run build` 通过 `scripts/build.js` 与 `scripts/render.jsx` 将同一套 React 组件生成三份静态 HTML，并生成 `robots.txt` 和 `sitemap.xml`。每页都包含正文、规范网址、各语言的备用网址、Open Graph 分享信息和 Organization 结构化数据。生产域名在 `scripts/render.jsx` 中配置为 `https://coci.uk`。

发布时使用完整的 `dist/` 目录，资源路径以站点根目录为基准。用 `npm run preview` 检查构建后的网页源代码，开发服务器仍由浏览器渲染。页面正文和语言链接不依赖 JavaScript，交互终端需要 JavaScript。

启用 JavaScript 时，旧链接 `?lang=zh-CN`、`?lang=zh-TW`、`?lang=en` 会打开对应页面，保留其他参数和页内锚点。切换语言会重新加载页面并记住选择。访问根目录时会沿用已记住的语言，直接访问英文和繁体中文目录时优先使用该目录的语言。

## Cloudflare 部署

项目使用 Cloudflare Workers Static Assets，配置见 `wrangler.jsonc`。现有 Worker 名为 `c-interface`。发布前先运行 `npm run build`。

- **Cloudflare 自带的 GitHub 集成**：在现有 Worker 的 Builds 设置里连接本仓库。构建命令为 `npm run build`，部署命令为 `npx wrangler deploy`。接入后，推送到配置的生产分支才会触发自动发布。
- **手动部署**：登录 Wrangler 后运行 `npx wrangler deploy --config wrangler.jsonc`。

不要把 Cloudflare 或 R2 凭证提交到仓库。
