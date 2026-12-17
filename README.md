# 叙墨 · 小说工作台

一个纯前端的小说资料整理工具：导入小说文本，自动按章节切分，提取剧情摘要、人物、事件、场景与伏笔，并可按指定范围生成给大语言模型使用的上下文。无需后端，所有书籍数据只保存在浏览器本地。

## 功能

- 导入本地 TXT / Markdown 文件，或直接粘贴正文；自动识别 UTF-8 / GB18030 编码
- 按“第 X 章 / 回 / 卷 / 部 / 篇”、`chapter N`、序章、楔子、尾声、番外及 Markdown 标题切分章节；超长文本自动分块
- 本地规则提取五类要素：剧情摘要、出场人物、关键事件、场景设定、伏笔线索
- 手动编辑提取结果，并标记“本地摘录 / 已修订 / AI 提取”状态
- 配置 Chat Completions 兼容接口后，可单章或批量调用大模型提取（API Key 仅存于当前页面会话，不会写入文件或本地存储）
- 按章节范围、字数上限、关键词和要素类型生成上下文，支持复制或下载为 TXT
- 书架功能：使用 IndexedDB 在浏览器内保存多本书
- 内置示例小说「雾隐长安」；水墨风格界面，适配移动端

## 快速开始

### 构建

需要 Node.js。在项目目录执行：

```bash
npm install
node build.cjs
```

`build.cjs` 会把 `style.css`、Lucide 图标库、`art.js`、`engine.js`、`app.js` 内联进 `page.html` 模板，生成单文件 `index.html`。直接用浏览器打开 `index.html` 即可使用。

> `index.html` 和 `check.html` 是构建产物，已加入 `.gitignore`，请通过上面的命令生成。

### 测试（可选）

```bash
node test.cjs
```

该命令会先运行 `engine.js` 的解析/分块/打包断言，再生成带内嵌自测脚本的 `check.html`。用浏览器打开 `check.html`，若页面 `<body>` 的 `data-test` 属性为 `passed` 即表示通过。

## 项目结构

| 文件 | 说明 |
| --- | --- |
| `page.html` | 页面模板，含 `/*style*/` 与 `/*scripts*/` 占位符 |
| `style.css` | 界面样式与响应式布局 |
| `art.js` | Canvas 水墨山峦背景绘制 |
| `engine.js` | 章节切分、要素提取与上下文打包的核心逻辑 |
| `app.js` | 交互逻辑、IndexedDB 书架、AI 请求与上下文生成 |
| `build.cjs` | 构建脚本：内联样式与脚本，产出 `index.html` |
| `test.cjs` | 断言测试并生成 `check.html` |
| `index.html` | 构建产物（单文件应用，未提交） |
| `check.html` | 测试页面（构建产物，未提交） |

## AI 接口配置

点击页面上的「模型设置」，填写：

- **聊天接口完整地址**：需兼容 Chat Completions 格式，例如 `https://…/v1/chat/completions`；也允许本机 `http://localhost` 或 `http://127.0.0.1`
- **模型名称**
- **API Key**：仅保存在当前页面会话中，刷新页面后失效

注意事项：

- 接口需要允许浏览器跨域请求（CORS）
- 正文会发送到你填写的接口，可能产生费用
- 系统提示要求模型返回长度为 5 的 JSON 字符串数组，顺序依次为剧情摘要、出场人物、关键事件、场景设定、伏笔线索

## 隐私

无后端、无账号、无遥测。书籍数据保存在浏览器 IndexedDB（数据库名 `xumo`）中，API Key 只存在于当前页面内存。

## 仓库

https://github.com/guangyaoyu827-web/novel-analyzer
