# Idea Refinery（创意精炼厂）

一个帮助独立开发者将原始想法转化为完整产品构想的交互式Web应用。

## 功能特点

- 🎯 **JTBD框架**：基于任务视角明确要解决的问题
- ⚠️ **Pre-mortem分析**：预见失败并提前预防
- 🎨 **MVP减法思维**：聚焦核心功能，避免过度设计
- 📖 **故事思维**：深入理解用户旅程
- ✅ **灵魂三问**：最终自检确保万无一失
- 🤖 **AI助手**：每个步骤都有AI智能体辅助
- 🌟 **220+ 模型支持**：支持硅基流动（80+）、302.AI（140+）等提供商的海量模型
- 📄 **文档生成**：自动生成适合AI编程工具的产品文档

## 技术栈

- **前端框架**：Next.js 15 (App Router)
- **UI组件**：Shadcn/UI + Tailwind CSS
- **AI集成**：Vercel AI SDK
- **状态管理**：Zustand
- **Markdown**：react-markdown + remark-gfm

## 快速开始

### 1. 安装依赖

\`\`\`bash
npm install
\`\`\`

### 2. 运行开发服务器

\`\`\`bash
npm run dev
\`\`\`

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 3. 配置 AI 助手（可选但推荐）

1. 在应用右上角点击 "AI 配置" 按钮
2. 选择您喜欢的 AI 提供商：
   - **302.AI**（推荐）- 一站式AI平台，支持多种模型
   - **硅基流动** - 高性能国产AI推理平台
   - **OpenAI** - GPT系列官方
   - **DeepSeek** - 性价比极高
   - **智谱AI** - GLM系列模型
   - **自定义** - 任何兼容OpenAI格式的API
3. 输入您的 API Key
4. 点击"测试连接"验证配置
5. 启用 AI 助手

**推荐提供商：**

- **[302.AI](https://302.ai/?ref=P66Qe3)** - 新用户首充赠送额度，支持多种模型
- **[硅基流动](https://siliconflow.cn/)** - 国内访问快，价格实惠
- **[DeepSeek](https://platform.deepseek.com/)** - API价格极低，性能优秀

配置完成后，AI助手将在每个步骤中为您提供专业的产品指导！

## 使用流程

### 第一步：JTBD框架
- 描述你的原始想法
- 回答6个关键问题（用户是谁、情境、任务、期望、替代方案、痛点）
- 重新表述你的想法
- 通过检验清单

### 第二步：Pre-mortem分析
- 设想项目失败的场景
- 列举至少5个失败原因
- 评估风险等级
- 制定预防措施
- 更新需求描述

### 第三步：MVP减法思维
- 明确核心假设
- 列出所有想做的功能
- 用三个问题筛选（没有能用？验证假设？首次需要？）
- 确定P0功能（最多3-5个）
- 创建"不做清单"

### 第四步：故事思维
- 构建用户故事（四幕结构）
- 绘制用户画像（三维构建法）
- 设计用户旅程（四个阶段）
- 生成故事化Prompt

### 第五步：灵魂三问
- 用户是谁？
- 痛点在哪？
- 为什么选你？
- 获得最终评分
- 导出完整文档

## AI助手角色

每个步骤都有专门的AI智能体：

1. **JTBD质检员**：检查任务描述的完整性和合理性
2. **悲观主义者**：帮助预见失败场景和风险
3. **砍刀手**：强制做减法，聚焦核心
4. **故事讲述者**：构建有感染力的用户故事
5. **终极架构师**：最终检查并生成文档

## 导出文档

完成所有步骤后，点击"导出文档"按钮，系统会生成一个Markdown文档，包含：

- Context & Vision（背景与愿景）
- Product Specifications（产品规格）
- Risk Mitigation（风险缓解）
- User Journey（用户旅程）
- Final Check（最终检查）
- Technical Implementation Guidelines（技术实施指南）

这个文档可以直接用于指导AI编程工具（如Cursor、Windsurf、Bolt.new）进行开发。

## 项目结构

\`\`\`
idea-refinery/
├── app/
│   ├── api/chat/          # AI聊天API
│   ├── page.tsx           # 主页面
│   └── globals.css        # 全局样式
├── components/
│   ├── steps/             # 五个步骤组件
│   │   ├── JTBDStep.tsx
│   │   ├── PreMortemStep.tsx
│   │   ├── MVPStep.tsx
│   │   ├── StoryStep.tsx
│   │   └── FinalCheckStep.tsx
│   ├── AIAssistant.tsx    # AI助手
│   └── MarkdownPreview.tsx # 文档预览
├── lib/
│   ├── store.ts           # Zustand状态管理
│   └── markdown-generator.ts # 文档生成器
└── components/ui/         # Shadcn UI组件
\`\`\`

## 贡献

欢迎提交Issue和Pull Request！

## 许可证

MIT

## 作者

独立开发者工具集 - 帮助开发者更好地构建产品
