# 更新日志

## [1.2.0] - 2025-12-19

### 🎉 全面模型库大升级

#### ✨ 硅基流动模型库扩充（80+ 模型）

**最新推理模型系列：**
- Moonshot Kimi-K2-Thinking（Pro版本）
- Qwen3-Next-80B-A3B-Thinking
- DeepSeek-V3.2-Exp
- DeepSeek-R1 及完整蒸馏系列

**全新模型系列：**
- Kwaipilot/KAT-Dev
- MiniMaxAI/MiniMax-M2
- InclusionAI Ling 系列（1T、flash、mini）
- ByteDance Seed-OSS-36B
- StepFun Step3
- Baidu ERNIE-4.5
- Ascend Pangu-Pro-MoE
- Tencent Hunyuan-A13B

**完整Qwen3系列（最新）：**
- Qwen3-235B-A22B-Instruct/Thinking-2507
- Qwen3-30B-A3B-Instruct/Thinking-2507
- Qwen3-Coder-480B/30B
- Qwen3-32B/14B/8B

#### ✨ 302.AI模型库扩充（140+ 模型）

**OpenAI最新：**
- O3-mini（最新推理模型）
- O1（完整版）

**Google Gemini 2.0系列：**
- Gemini-2.0-Flash-Thinking-Exp（推理版本）
- Gemini-2.0-Flash-Exp
- Gemini-1.5系列完整版本

**DeepSeek R1完整系列：**
- DeepSeek-R1
- DeepSeek-R1-Distill（Qwen/Llama蒸馏版本）
- DeepSeek-Reasoner

**国产大模型全覆盖：**
- 豆包系列（Pro/Lite 4K/32K/128K）
- 百川系列（Baichuan2/3-Turbo 192K）
- 零一万物Yi系列（Lightning/Large/Medium）
- MiniMax ABAB系列
- 阶跃星辰Step系列（1/2代，最大256K上下文）
- 讯飞星火4-Ultra
- 百度文心全系列
- 腾讯混元全系列
- 商汤日日新SenseChat-5

**国际主流模型：**
- Llama 3.3/3.2完整系列
- Mistral/Mixtral全系列
- Claude 3.5-Haiku（最新）
- Cohere Command-R系列
- AI21 Jamba-1.5系列

#### 📦 优化改进

- 模型按系列分组，结构清晰
- 添加详细注释标注推荐模型
- 最新模型优先显示
- 支持Pro版本模型（硅基流动）

---

## [1.1.0] - 2024-12-19

### 🚀 重大更新：大幅扩充模型选择

#### ✨ 新增功能

- **硅基流动 40+ 模型**
  - 新增 DeepSeek-V3（最新）
  - 新增完整的 Qwen2.5 系列（10+ 模型）
  - 新增 Yi、InternLM、Llama、Mistral、Gemma 系列
  - 支持几乎所有主流开源模型

- **302.AI 20+ 模型**
  - 新增 Claude-3.5-Sonnet（最新版）
  - 新增 Gemini-2.0-Flash（Google最新）
  - 新增 O1 系列推理模型
  - 新增豆包、通义千问等国产模型

- **优化的模型选择界面**
  - 新增 AIModelSelect 组件
  - 支持模型分组显示
  - 添加推荐标签（推荐、最新、高性能）
  - 智能提示每个提供商的推荐模型

- **其他提供商扩充**
  - DeepSeek 新增 deepseek-reasoner
  - 智谱AI 新增 glm-4-plus 等 4 个模型
  - OpenAI 新增 o1 系列

#### 📊 数据统计

- 总模型数：从 19 个增加到 80+ 个（+321%）
- 硅基流动：从 3 个增加到 40+ 个
- 302.AI：从 6 个增加到 25+ 个

#### 📝 文档更新

- 更新 `AI_CONFIG_GUIDE.md` 包含所有新模型
- 新增 `UPDATE_V1.1.md` 详细更新说明

---

## [1.0.0] - 2024-12-19

### 🎉 重大更新：真正的 AI 助手功能

#### ✨ 新增功能

- **多提供商支持**
  - 支持 6 种 AI 提供商：302.AI、硅基流动、OpenAI、DeepSeek、智谱AI、自定义
  - 用户可自由选择最适合自己的服务商
  - 每个提供商都有预设的 Base URL 和推荐模型

- **AI 配置界面**
  - 全新的配置对话框，界面友好
  - 支持选择提供商、输入 API Key、选择模型
  - 内置 API 连接测试功能
  - 一键启用/禁用 AI 助手

- **智能对话**
  - 五个步骤各有专属 AI 角色
  - 支持流式响应，实时显示 AI 回复
  - 可以随时停止生成
  - 完整的对话历史记录

- **安全与隐私**
  - API Key 仅保存在浏览器本地
  - 不上传到任何服务器
  - 用户完全掌控自己的数据

#### 📝 文档更新

- 新增 `AI_CONFIG_GUIDE.md` - 详细的 AI 配置指南
  - 各提供商详细介绍
  - 配置步骤说明
  - 故障排查指南
  - 成本估算参考
  
- 更新 `README.md`
  - 添加 AI 配置说明
  - 推荐提供商信息
  - 移除旧的环境变量配置

#### 🔧 技术改进

- 新增 `lib/ai-config-store.ts` - AI 配置状态管理
- 重写 `components/AIAssistant.tsx` - 支持真实 AI 调用
- 新增 `components/AIConfigDialog.tsx` - 配置对话框组件
- 更新 `app/api/chat/route.ts` - 支持多提供商的聊天 API
- 新增 `app/api/test-ai/route.ts` - API 连接测试端点
- 添加新的 UI 组件：Dialog、Select、Label、Switch

#### 🐛 Bug 修复

- 修复 Zustand persist 在服务器端的水合问题
- 修复 FinalCheckStep 的 useEffect 无限循环
- 优化状态更新逻辑，避免不必要的重新渲染

---

## [0.1.0] - 2024-12-19

### 🎉 首次发布

#### ✨ 核心功能

- **完整的五步工作流**
  1. JTBD 框架 - 明确问题
  2. Pre-mortem 分析 - 预见失败
  3. MVP 减法思维 - 聚焦核心
  4. 故事思维 - 理解用户
  5. 灵魂三问 - 最终检验

- **左中右三栏布局**
  - 左侧：步骤导航 + 进度显示
  - 中间：主工作区
  - 右侧：AI 助手 + 文档预览

- **自动文档生成**
  - 实时 Markdown 预览
  - 一键导出完整文档
  - 适配 AI 编程工具（Cursor、Windsurf 等）

- **状态持久化**
  - Zustand 状态管理
  - localStorage 自动保存
  - 刷新不丢失数据

- **美观的 UI**
  - Shadcn/UI + Tailwind CSS
  - 深色模式支持
  - 响应式设计
  - 渐变色视觉效果

#### 📝 文档

- `README.md` - 项目说明
- `USAGE.md` - 详细使用指南
- `START_GUIDE.md` - 启动和故障排查
- `fix-and-start.bat` - 一键修复并启动脚本

#### 🛠️ 技术栈

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Shadcn/UI
- Zustand
- React Markdown

---

## 即将推出

### 🚀 计划中的功能

- [ ] 多项目管理
- [ ] 云端同步
- [ ] 团队协作
- [ ] 项目模板库
- [ ] 数据可视化（痛点矩阵、用户旅程图）
- [ ] 导出 PDF/Word 格式
- [ ] AI 自动补全和建议
- [ ] 更多语言支持

---

**感谢您的使用和支持！**

如有问题或建议，欢迎提交 Issue 或 PR。

