# AI 助手配置指南

## 🎯 概述

Idea Refinery 的 AI 助手支持多种大模型提供商，您可以根据自己的需求选择合适的服务商和模型。所有配置信息均保存在浏览器本地，确保您的 API Key 安全。

## 🚀 支持的提供商

### 1. 302.AI（推荐）

**特点：**
- ✅ 一站式 AI 应用平台
- ✅ 支持多种主流模型（GPT、Claude、DeepSeek等）
- ✅ 国内访问友好
- ✅ 新用户首充赠送额度

**获取 API Key：**
1. 访问：https://302.ai/?ref=P66Qe3
2. 注册并登录账号
3. 进入"API Keys"页面
4. 创建新的 API Key

**配置信息：**
- **Base URL**: `https://api.302.ai/v1`
- **支持模型系列**（140+ 模型）:
  - **OpenAI系列**: gpt-4o, gpt-4o-mini, o3-mini（最新）, o1, o1-preview 等
  - **Claude系列**: claude-3-5-sonnet（最新）, claude-3-5-haiku（新）, claude-3-opus 等
  - **DeepSeek系列**: deepseek-r1（最新推理）, deepseek-r1-distill系列, deepseek-chat, deepseek-coder
  - **Google Gemini**: gemini-2.0-flash-thinking（推理版）, gemini-2.0-flash, gemini-1.5-pro 等
  - **通义千问**: qwen-max, qwen2.5系列, qwq-32b-preview（推理）等
  - **智谱GLM**: glm-4-plus, glm-4系列, glm-4v 等
  - **Moonshot Kimi**: moonshot-v1-8k/32k/128k
  - **豆包系列**: doubao-pro/lite（4k/32k/128k上下文）
  - **百川系列**: baichuan2/3-turbo（最大192K上下文）
  - **零一万物**: yi-lightning, yi-large, yi-medium 等
  - **MiniMax**: abab6.5系列
  - **阶跃星辰**: step-1/2系列（最大256K上下文）
  - **讯飞星火**: spark-4-ultra, spark-max 等
  - **文心系列**: ernie-4.0, ernie-3.5 等
  - **腾讯混元**: hunyuan-pro, hunyuan-turbo 等
  - **Llama系列**: llama-3.3, llama-3.2系列（含视觉版）
  - **Mistral系列**: mistral-large, mixtral-8x22b 等
  
- **推荐模型**: 
  - `deepseek-r1` - 最强推理能力
  - `o3-mini` - OpenAI最新推理模型
  - `claude-3-5-sonnet-20241022` - 最新Claude，理解能力强
  - `gemini-2.0-flash-thinking-exp` - Google最新推理版
  - `qwen-max` - 阿里最强模型，中文优秀
  - `step-1-256k` - 超长上下文（256K）

**价格参考：**
- 首充赠送额度可供测试
- 按实际使用量计费，不同模型价格不同

---

### 2. 硅基流动

**特点：**
- ✅ 国产高性能 AI 推理平台
- ✅ 国内访问速度快
- ✅ 价格实惠
- ✅ 支持多种开源模型

**获取 API Key：**
1. 访问：https://siliconflow.cn/
2. 注册并登录
3. 在控制台创建 API Key

**配置信息：**
- **Base URL**: `https://api.siliconflow.cn/v1`
- **支持模型系列**（80+ 模型）:
  - **Moonshot Kimi系列**（最新月之暗面推理模型）:
    - `Pro/moonshotai/Kimi-K2-Thinking` - Pro版推理模型
    - `moonshotai/Kimi-K2-Thinking` - 标准版推理模型
    - `moonshotai/Kimi-K2-Instruct-0905` - 指令微调版
  - **DeepSeek系列**（强推）:
    - `deepseek-ai/DeepSeek-V3.2-Exp` - 最新实验版
    - `Pro/deepseek-ai/DeepSeek-V3.2-Exp` - Pro增强版
    - `deepseek-ai/DeepSeek-V3.1-Terminus` - 终极版
    - `Pro/deepseek-ai/DeepSeek-R1` - R1推理模型Pro版
    - `deepseek-ai/DeepSeek-R1` - R1推理模型
    - `deepseek-ai/DeepSeek-R1-Distill-Qwen-32B` - 蒸馏版（32B）
    - `deepseek-ai/DeepSeek-V2.5` - 稳定版
  - **Qwen3系列**（最新通义千问第三代）:
    - `Qwen/Qwen3-235B-A22B-Thinking-2507` - 推理版（2350亿参数）
    - `Qwen/Qwen3-235B-A22B-Instruct-2507` - 指令版
    - `Qwen/Qwen3-Next-80B-A3B-Thinking` - 推理版（800亿）
    - `Qwen/Qwen3-Coder-480B-A35B-Instruct` - 代码专用（4800亿）
    - `Qwen/Qwen3-30B-A3B-Instruct-2507` - 标准版
  - **Qwen2.5系列**（稳定版通义千问）:
    - `Qwen/Qwen2.5-72B-Instruct-128K` - 长上下文版
    - `Qwen/Qwen2.5-72B-Instruct` - 标准版
    - `Qwen/Qwen2.5-Coder-32B-Instruct` - 代码专用
    - `Qwen/QwQ-32B` - 推理模型
  - **智谱GLM系列**（最新GLM 4.6）:
    - `zai-org/GLM-4.6` - 最新4.6版本
    - `zai-org/GLM-4.5` - 4.5标准版
    - `THUDM/GLM-Z1-32B-0414` - Z1系列
    - `Pro/THUDM/glm-4-9b-chat` - Pro高性能版
  - **MiniMax系列**:
    - `MiniMaxAI/MiniMax-M2` - 第二代
    - `MiniMaxAI/MiniMax-M1-80k` - 长上下文
  - **InclusionAI灵系列**:
    - `inclusionAI/Ling-1T` - 万亿参数级
    - `inclusionAI/Ling-flash-2.0` - 快速版
  - **其他优秀模型**:
    - `Kwaipilot/KAT-Dev` - 快手AI
    - `ByteDance-Seed/Seed-OSS-36B-Instruct` - 字节跳动
    - `stepfun-ai/step3` - 阶跃星辰
    - `baidu/ERNIE-4.5-300B-A47B` - 百度文心
    - `tencent/Hunyuan-A13B-Instruct` - 腾讯混元
    - `internlm/internlm2_5-7b-chat` - 书生·浦语

- **推荐模型**: 
  - `deepseek-ai/DeepSeek-V3.2-Exp` - 最新最强（推荐）
  - `Pro/moonshotai/Kimi-K2-Thinking` - 月之暗面推理王者
  - `Qwen/Qwen3-235B-A22B-Thinking-2507` - 通义千问第三代推理版
  - `zai-org/GLM-4.6` - 智谱最新版，中文优秀
  - `Qwen/Qwen2.5-72B-Instruct-128K` - 超长上下文

**特色：**
- 新用户注册即得 **2000万 Tokens**
- 支持国内最全的开源模型
- 高性能推理，响应速度快
- 价格透明，按量计费

**价格参考：**
- 新用户赠送2000万tokens
- DeepSeek-V3: ~¥0.14/百万tokens（输入）
- Qwen2.5-72B: ~¥0.35/百万tokens（输入）
- API 调用价格业界最低

---

### 3. DeepSeek

**特点：**
- ✅ 性价比极高（业界最低价）
- ✅ 推理能力强
- ✅ 代码理解优秀
- ✅ 中文支持好

**获取 API Key：**
1. 访问：https://platform.deepseek.com/
2. 注册并充值（500万tokens免费额度）
3. 创建 API Key

**配置信息：**
- **Base URL**: `https://api.deepseek.com/v1`
- **支持模型**:
  - `deepseek-chat` - 通用对话（推荐）
  - `deepseek-reasoner` - 推理模型（强思维链）
  - `deepseek-coder` - 代码专用

- **推荐模型**:
  - `deepseek-chat` - 日常使用首选
  - `deepseek-reasoner` - 需要复杂推理时使用
  - `deepseek-coder` - 编程相关任务

**价格参考：**
- deepseek-chat:
  - 输入：¥1/百万tokens
  - 输出：¥2/百万tokens
- deepseek-reasoner:
  - 缓存输入：¥1/百万tokens
  - 非缓存输入：¥0.25/百万tokens
  - 输出：¥8/百万tokens
- 新用户赠送500万tokens

---

### 4. OpenAI

**特点：**
- ✅ GPT 系列官方
- ✅ 模型质量最高
- ✅ 生态完善
- ❌ 需要国外信用卡
- ❌ 国内访问需要代理

**获取 API Key：**
1. 访问：https://platform.openai.com/api-keys
2. 登录账号并创建 API Key

**配置信息：**
- **Base URL**: `https://api.openai.com/v1`
- **推荐模型**:
  - `gpt-4-turbo` - 最强模型
  - `gpt-4o` - 最新模型
  - `gpt-3.5-turbo` - 性价比选择

**价格参考：**
- GPT-4: $10/百万tokens（输入）
- GPT-3.5: $0.5/百万tokens（输入）

---

### 5. 智谱AI (GLM)

**特点：**
- ✅ 国产大模型
- ✅ 中文理解优秀
- ✅ 支持函数调用
- ✅ 国内访问稳定

**获取 API Key：**
1. 访问：https://open.bigmodel.cn/
2. 注册并实名认证
3. 获取 API Key

**配置信息：**
- **Base URL**: `https://open.bigmodel.cn/api/paas/v4`
- **支持模型**:
  - `glm-4-plus` - 最强版本（推荐）
  - `glm-4-0520` - 高性能版本
  - `glm-4` - 标准版本
  - `glm-4-air` - 轻量快速
  - `glm-4-airx` - 超快速版
  - `glm-4-flash` - 闪电版
  - `glm-3-turbo` - 经济实惠

- **推荐模型**:
  - `glm-4-plus` - 综合能力最强
  - `glm-4-flash` - 响应速度最快
  - `glm-4-air` - 性价比高

**价格参考：**
- 新用户赠送体验额度
- glm-4-plus: 较高但性能最强
- glm-4-flash: 价格低响应快
- 按tokens计费

---

### 6. 自定义

如果您使用其他兼容 OpenAI API 格式的服务商（如 Azure OpenAI、本地部署的模型等），可以选择"自定义"选项。

**配置要求：**
- API 必须兼容 OpenAI 的 `/v1/chat/completions` 接口
- 支持流式响应（stream: true）

---

## 📖 配置步骤

### 1. 打开配置对话框

在应用右上角点击 **"AI 配置"** 按钮。

### 2. 选择提供商

从下拉菜单中选择您的 AI 提供商。系统会自动填充对应的 Base URL。

### 3. 输入 API Key

在 "API Key" 输入框中粘贴您的密钥。

**安全提示：** 
- API Key 仅保存在浏览器本地存储
- 不会上传到任何服务器
- 建议使用独立的 API Key 便于管理

### 4. 选择模型

根据提供商选择合适的模型。不同模型在性能、价格和能力上有所差异。

**选择建议：**
- **日常使用**: 选择性价比高的模型（如 deepseek-chat）
- **重要决策**: 选择能力最强的模型（如 gpt-4-turbo）
- **预算有限**: 选择价格最低的模型（如 gpt-3.5-turbo）

### 5. 测试连接

点击 **"测试连接"** 按钮验证配置是否正确。

**成功标志：**
- 显示 "✓ API 配置正确"
- "测试连接" 按钮变为绿色

**失败排查：**
- 检查 API Key 是否正确
- 确认账户是否有余额
- 验证网络连接（部分提供商需要代理）

### 6. 启用 AI 助手

打开 **"启用 AI 助手"** 开关。

### 7. 保存配置

点击 **"保存配置"** 按钮。

---

## 💡 使用技巧

### 每个步骤的 AI 角色

1. **JTBD 质检员**（第一步）
   - 检查用户定义是否具体
   - 引导你明确情境和任务
   - 挑战你的假设

2. **悲观主义者**（第二步）
   - 帮助想象失败场景
   - 识别潜在风险
   - 建议预防措施

3. **砍刀手**（第三步）
   - 强制做减法
   - 判断功能优先级
   - 建议"不做清单"

4. **故事讲述者**（第四步）
   - 丰富用户画像
   - 优化用户故事
   - 设计用户旅程

5. **终极架构师**（第五步）
   - 最终检验
   - 评估完整性
   - 给出开发建议

### 提问技巧

**好的提问示例：**
- "我的目标用户定义是XXX，你觉得够具体吗？"
- "这个功能应该放在P0还是P1？"
- "我的痛点描述有问题吗？"

**避免：**
- 过于宽泛的问题
- 是非题（AI更擅长提供建议而非判断）
- 一次问多个问题

---

## 🔧 故障排查

### 问题1：API Key 无效

**症状：** 测试连接失败，提示 API Key 错误

**解决方法：**
1. 重新复制 API Key（注意不要有多余空格）
2. 检查 API Key 是否过期
3. 确认账户是否激活
4. 联系提供商客服

### 问题2：网络连接失败

**症状：** 请求超时或连接被拒绝

**解决方法：**
1. 检查网络连接
2. 如果使用 OpenAI，确认是否需要代理
3. 尝试切换到国内提供商（302.AI、硅基流动）

### 问题3：余额不足

**症状：** 提示账户余额不足

**解决方法：**
1. 登录提供商平台查看余额
2. 充值或领取免费额度
3. 切换到有余额的提供商

### 问题4：响应很慢

**症状：** AI 回复需要很长时间

**可能原因：**
- 网络延迟
- 模型负载高
- 选择的模型较大

**解决方法：**
1. 切换到更快的模型
2. 使用国内提供商
3. 检查网络状况

### 问题5：回复质量不佳

**症状：** AI 回答不够准确或相关

**解决方法：**
1. 切换到更强大的模型
2. 提供更详细的上下文
3. 重新措辞你的问题
4. 尝试不同的提供商

---

## 💰 成本估算

### 典型使用场景

完成一个完整的产品构想（五个步骤），预计 token 使用量：

**保守估算：**
- 输入：约 5,000 tokens
- 输出：约 10,000 tokens
- 总计：约 15,000 tokens

**成本参考：**

| 提供商 | 模型 | 单次成本 | 100次成本 |
|--------|------|----------|-----------|
| DeepSeek | deepseek-chat | ¥0.03 | ¥3 |
| 硅基流动 | DeepSeek-V2.5 | ¥0.05 | ¥5 |
| 302.AI | deepseek-chat | ¥0.08 | ¥8 |
| 302.AI | gpt-4-turbo | ¥0.30 | ¥30 |
| OpenAI | gpt-3.5-turbo | $0.02 | $2 |
| OpenAI | gpt-4-turbo | $0.15 | $15 |

**结论：** 使用 DeepSeek 或硅基流动，100个项目构想只需几元钱！

---

## 🔒 安全与隐私

### 数据安全

1. **API Key 存储**
   - 仅保存在浏览器 localStorage
   - 不上传到任何服务器
   - 清除浏览器数据即可删除

2. **对话内容**
   - 直接发送到您选择的 AI 提供商
   - 不经过我们的服务器
   - 遵循各提供商的隐私政策

3. **项目数据**
   - 保存在浏览器本地
   - 不会自动同步到云端
   - 您完全掌控自己的数据

### 最佳实践

1. **使用独立的 API Key**
   - 为不同应用创建不同的 Key
   - 便于管理和撤销

2. **定期轮换密钥**
   - 定期更新 API Key
   - 提高安全性

3. **监控使用量**
   - 定期检查 API 使用情况
   - 设置用量警报

4. **不要分享**
   - 不要将 API Key 发送给他人
   - 不要在公开场合展示

---

## 📞 获取帮助

### 提供商支持

- **302.AI**: 访问官网联系客服
- **硅基流动**: https://siliconflow.cn/
- **DeepSeek**: https://platform.deepseek.com/
- **OpenAI**: https://help.openai.com/

### 常见问题

访问项目的 GitHub Issues 页面提交问题。

---

**祝您使用愉快！🚀**

有了 AI 助手的帮助，您的产品构想将更加完善和专业！

