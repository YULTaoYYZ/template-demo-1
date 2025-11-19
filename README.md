# Project Template

这是一个为 **Code Generation Platform** 准备的最小 Node.js / Express 模板工程，
可以作为 Code Generation 页面中的 `Project Folder With Spec` 选项使用。

## 内容概览

```text
project-template/
  package.json       # Node 项目配置
  README.md          # 本说明
  spec-guide.md      # 示例 Spec 文档
  src/
    index.js         # Express 应用入口
    api.js           # 示例 API 路由（/ping, /health）
    utils.js         # 简单工具函数示例
```

## 运行方式（独立运行模板）

```bash
cd project-template
npm install
npm start
```

启动后默认监听 `http://localhost:3000`，内置两个简单接口：

- `GET /ping` → `{ message: "pong" }`
- `GET /health` → `{ status: "ok", uptimeMs, timestamp }`

## 在 Code Generation Platform 中使用

在前端的 **Codebase Generation** 页面中：

1. 将 `Project Folder With Spec` 填写为模板的绝对路径，例如：

   ```text
   D:\code-generation-platform\project-template
   ```

2. 填写 GitHub Repository Name / Description；
3. 点击 “Generate Codebase”。

平台会：

- 读取 `spec-guide.md` 作为当前项目的需求描述；  
- 将本目录整体复制到新项目目录；  
- 根据 Spec 和全局规范 / snippets 生成或修改代码；  
- 初始化 Git 并推送到新的 GitHub 仓库。  

## 说明

- 模板刻意保持**简单**，方便 LLM 在此基础上做增量修改（例如新增路由、接入 JWT、中间件等）；  
- 如果你需要更复杂的模板（带数据库、测试、CI 等），可以在此基础上扩展更多文件。  


