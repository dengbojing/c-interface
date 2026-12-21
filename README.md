# c-interface｜因特菲斯官网

重庆因特菲斯信息技术有限公司的官方网站。使用 React 和 Vite 构建，包含公司介绍、能力与案例、联系方式和地图。首页以 16-bit 像素风呈现，桌面上的 Bash 风格终端是浏览器内的交互演示，不执行真实系统命令。

- 官网：[coci.uk](https://coci.uk/)
- 备用地址：[Workers.dev](https://c-interface.dengbojing.workers.dev/)

## 本地开发

需要 Node.js 20.19+（20.x）或 22.12+，以及 npm。

```bash
npm ci
npm run dev
```

打开终端提示的本地地址。执行以下命令可构建并预览生产版本：

```bash
npm run build
npm run preview
```

构建输出在 `dist/`。

## 内容和语言

- `src/i18n.js`：简体中文、繁体中文和英文文案，支持 `?lang=zh-CN`、`?lang=zh-TW` 和 `?lang=en`。
- `src/cases.js`：案例入口。
- `src/contact.js`：公司邮箱、联系地址和地图配置。
- `src/Workstation.jsx`、`src/terminal.js`：首页终端与内置演示命令。

## Cloudflare 部署

项目使用 Cloudflare Workers Static Assets，配置见 `wrangler.jsonc`。现有 Worker 名为 `c-interface`。发布前先运行 `npm run build`。

- **Cloudflare 自带的 GitHub 集成**：在现有 Worker 的 Builds 设置里连接本仓库。构建命令为 `npm run build`，部署命令为 `npx wrangler deploy`。接入后，推送到配置的生产分支才会触发自动发布。
- **手动部署**：登录 Wrangler 后运行 `npx wrangler deploy --config wrangler.jsonc`。

不要把 Cloudflare 或 R2 凭证提交到仓库。
