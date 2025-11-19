# Sample Spec: Minimal Flight Info API

## Context / 背景

本模板工程用于演示 Code Generation Platform 的最小后端服务：

- 技术栈：Node.js + Express；
- 功能：提供基础健康检查和一个简化的 “ping” 接口；
- 未来可以在此基础上增量添加更多 API（例如航班信息查询、用户登录等）。

## Goals / 目标

- 提供一个最小可运行的 Express 项目骨架；  
- 便于 LLM 在此基础上通过 **patch 模式** 增量修改代码；  
- 与全局规范库中的 `auth`、`logging`、`email-flight-info` 等能力保持兼容。  

## Current Endpoints / 当前已实现接口

- `GET /ping` → 返回 `{ message: "pong" }`，用于连通性测试；  
- `GET /health` → 返回 `{ status: "ok", uptimeMs, timestamp }`，用于存活探测。  

## Future Extensions / 未来可扩展方向

- 增加 `GET /flights` 接口，返回简单的航班列表；  
- 接入 JWT 鉴权中间件，保护部分路由（参考 `openspec/specs/auth/spec.md` + snippets）；  
- 增加结构化日志输出中间件（参考 `openspec/specs/logging/spec.md` + snippets）。  


