import { JTBDData, PreMortemData, MVPData, StoryData, FinalCheckData, PRDData } from './store';

export function generateMarkdown(
  jtbd: JTBDData,
  premortem: PreMortemData,
  mvp: MVPData,
  story: StoryData,
  finalCheck: FinalCheckData,
  prd: PRDData
): string {
  return `# 项目设计文档：${finalCheck.projectName || '未命名项目'}

> 由 Idea Refinery 生成 | 生成时间: ${new Date().toLocaleString('zh-CN')}

---

## 1. Context & Vision（背景与愿景）

### 1.1 核心价值主张（JTBD）

**我的原始想法**
${jtbd.originalIdea || '待填写'}

**用户是谁？**
${jtbd.user || '待填写'}

**情境是什么？**
${jtbd.context || '待填写'}

**要完成什么任务？**
${jtbd.task || '待填写'}

**期望的结果/感受是什么？**
${jtbd.expectedResult || '待填写'}

**目前的替代方案？**
${jtbd.alternativeSolution || '待填写'}

**替代方案的痛点？**
${jtbd.painPoint || '待填写'}

### 1.2 重新表述

${jtbd.restatement || '待填写'}

### 1.3 用户画像

**姓名：** ${story.userPersona.name || '待填写'}

**基本信息：** ${story.userPersona.basicInfo || '待填写'}

**技术水平：** ${story.userPersona.techLevel || '待填写'}

**一句话描述：** ${story.userPersona.oneLiner || '待填写'}

**典型场景：** ${story.userPersona.typicalScenario || '待填写'}

**当前方案：** ${story.userPersona.currentSolution || '待填写'}

**失败经历：** ${story.userPersona.failureExperience || '待填写'}

**表面需求：** ${story.userPersona.surfaceNeed || '待填写'}

**真实恐惧：** ${story.userPersona.deepFear || '待填写'}

**深层渴望：** ${story.userPersona.deepDesire || '待填写'}

### 1.4 用户故事

**开端：用户的日常**
${story.userStory.beginning || '待填写'}

**冲突：用户的困境**
${story.userStory.conflict || '待填写'}

**解决：用户发现你的产品**
${story.userStory.resolution || '待填写'}

**结局：用户获得的价值**
${story.userStory.ending || '待填写'}

---

## 2. Product Specifications（产品规格）

### 2.1 核心假设

${mvp.coreHypothesis || '待填写'}

### 2.2 验证标准

如果：
- **${mvp.verificationCriteria.userCount || 'N'}** 个用户
- 在 **${mvp.verificationCriteria.timeframe || 'N'}** 内
- 完成了 **${mvp.verificationCriteria.completionTask || '待填写'}**

则说明假设成立，值得继续投入。

### 2.3 P0 功能（MVP 范围）

${mvp.p0Features.map((f, i) => `${i + 1}. **${f.feature}**\n   - 理由：${f.reason}`).join('\n\n')}

### 2.4 明确不做的功能

#### 功能层面
${mvp.notDoingList.features.map((f, i) => `${i + 1}. **${f.feature}**\n   - 不做的理由：${f.reason}\n   - 重新考虑时机：${f.reconsiderWhen}`).join('\n\n')}

#### 用户群层面
${mvp.notDoingList.userGroups.map((g, i) => `${i + 1}. **${g.group}**\n   - 不考虑的理由：${g.reason}`).join('\n\n')}

#### 指标层面
${mvp.notDoingList.metrics.map((m, i) => `${i + 1}. **${m.metric}**\n   - 不追求的理由：${m.reason}\n   - 替代关注点：${m.alternativeFocus}`).join('\n\n')}

---

## 3. Risk Mitigation（风险缓解）

### 3.1 Pre-mortem 分析

**失败场景设定**

现在是 **${premortem.timeframe}** 后，${premortem.projectName} 已经彻底失败了。

具体表现是：
${premortem.failureScenario.map((s, i) => `${i + 1}. ${s}`).join('\n')}

### 3.2 主要失败原因与预防措施

${premortem.preventionMeasures.map((p, i) => `#### ${i + 1}. ${p.reason}

**预防措施：** ${p.measure}

**落实到需求：** ${p.implementation}
`).join('\n')}

### 3.3 保障性功能（防止失败）

${premortem.safeguardFeatures.map((f, i) => `${i + 1}. ${f}`).join('\n')}

---

## 4. User Journey（用户旅程）

### 4.1 发现阶段
- **用户如何知道这个产品：** ${story.userJourney.discovery.howToKnow || '待填写'}
- **用户的第一反应：** ${story.userJourney.discovery.firstReaction || '待填写'}
- **关键挑战：** ${story.userJourney.discovery.keyChallenge || '待填写'}

### 4.2 首次使用
- **用户第一步会做什么：** ${story.userJourney.firstUse.firstAction || '待填写'}
- **可能遇到的困惑：** ${story.userJourney.firstUse.possibleConfusion || '待填写'}
- **期望给用户的感受：** ${story.userJourney.firstUse.expectedFeeling || '待填写'}

### 4.3 核心流程（日常使用）
- **用户最常重复的操作：** ${story.userJourney.coreFlow.repeatedAction || '待填写'}
- **流程顺畅度评分：** ${story.userJourney.coreFlow.smoothness || 0}/5
- **如何让这个流程更好：** ${story.userJourney.coreFlow.improvement || '待填写'}

### 4.4 长期价值
- **用户为什么会持续使用：** ${story.userJourney.longTerm.whyContinue || '待填写'}
- **什么会让用户推荐给别人：** ${story.userJourney.longTerm.whyRecommend || '待填写'}

---

## 5. Final Check（最终检查）

### 5.1 灵魂三问

#### ❶ 用户是谁？ ${getScoreEmoji(finalCheck.userScore)}
- **一句话描述：** ${finalCheck.user.description}
- **用户的名字（虚构）：** ${finalCheck.user.name}
- **能给TA发微信吗？** ${finalCheck.user.canContact ? '✓ 能' : '✗ 不能'}

#### ❷ 痛点在哪？ ${getScoreEmoji(finalCheck.painPointScore)}
- **表面需求：** ${finalCheck.painPoint.surface}
- **深层痛点（带情绪）：** ${finalCheck.painPoint.deep}

**痛点验证：**
- ${finalCheck.painPoint.hasEmotion ? '✓' : '✗'} 有负面情绪（焦虑/烦躁/尴尬）
- ${finalCheck.painPoint.isHappening ? '✓' : '✗'} 正在发生（这周遇到过）
- ${finalCheck.painPoint.willingToPay ? '✓' : '✗'} 愿意付出（会立刻用解决方案）

**痛点强度：** 频率（${finalCheck.painPoint.frequency}）× 严重程度（${finalCheck.painPoint.severity}）= **${finalCheck.painPoint.score}分**

#### ❸ 为什么选你？ ${getScoreEmoji(finalCheck.differentiationScore)}
- **现有解决方案：** ${finalCheck.differentiation.existingSolution}
- **我的差异点：** ${finalCheck.differentiation.myDifference}
- **一句话总结：** ${finalCheck.differentiation.oneLiner}

### 5.2 最终判断

**是否可以开始：** ${finalCheck.canStart ? '✅ 可以开始' : '⚠️ 需要完善'}

${!finalCheck.canStart ? `
**建议：**
${finalCheck.userScore === 'red' || finalCheck.userScore === 'yellow' ? '- 重新审视目标用户定义' : ''}
${finalCheck.painPointScore === 'red' || finalCheck.painPointScore === 'yellow' ? '- 深入挖掘用户痛点' : ''}
${finalCheck.differentiationScore === 'red' || finalCheck.differentiationScore === 'yellow' ? '- 强化产品差异化' : ''}
` : ''}

---

## 6. Product Requirements Document（产品需求文档 PRD）

### 6.1 项目概览

**项目名称：** ${prd.projectName || '待填写'}

**一句话描述：** ${prd.oneLiner || '待填写'}

### 6.2 目标用户

${prd.targetUser || '待填写'}

### 6.3 要解决的问题

${prd.problemToSolve || '待填写'}

### 6.4 核心功能（P0，必须有）

${prd.coreFeatures.length > 0 ? prd.coreFeatures.map((f, i) => `${i + 1}. **${f.feature}**\n   - ${f.description}`).join('\n\n') : '待填写'}

### 6.5 不做的功能

${prd.notDoingFeatures.length > 0 ? prd.notDoingFeatures.map((f, i) => `${i + 1}. 不要 **${f.feature}**（${f.reason}）`).join('\n') : '待填写'}

### 6.6 用户流程

${prd.userFlow.length > 0 ? prd.userFlow.map(f => `${f.step}. 用户 ${f.action} → 看到 ${f.result}`).join('\n') : '待填写'}

### 6.7 技术约束

- **技术栈：** ${prd.techConstraints.techStack || '待填写'}
- **数据存储：** ${prd.techConstraints.dataStorage || '待填写'}
- **界面语言：** ${prd.techConstraints.language || '待填写'}
${prd.techConstraints.otherLimits ? `- **其他限制：** ${prd.techConstraints.otherLimits}` : ''}

### 6.8 成功标准

完成这些就算做完了：

${prd.successCriteria.length > 0 ? prd.successCriteria.map((c, i) => `${i + 1}. ${c.criterion}`).join('\n') : '待填写'}

---

## 7. Technical Implementation Guidelines（技术实施指南）

### 7.1 开发阶段一指令

\`\`\`
请作为高级全栈工程师，基于以上产品设计文档：

1. 初始化项目结构
2. 严格实现 P0 功能
3. 实施保障性功能
4. 参考用户旅程设计交互流程

技术栈建议：
- 根据项目特点选择合适的技术栈
- 优先考虑开发效率和可维护性
- 确保满足用户核心使用场景

设计原则：
- 简洁：专注核心功能
- 快速：优化关键路径
- 可靠：实施保障措施
\`\`\`

---

## 8. Next Steps（下一步行动）

1. ✅ 完成产品设计文档
2. 🔲 使用本文档与 AI 编程工具（Cursor/Windsurf/Bolt.new）协作
3. 🔲 实现 MVP 版本
4. 🔲 验证核心假设
5. 🔲 收集用户反馈
6. 🔲 迭代优化

---

*本文档由 [Idea Refinery](https://github.com/yourusername/idea-refinery) 自动生成*
`;
}

function getScoreEmoji(score: 'green' | 'yellow' | 'red'): string {
  switch (score) {
    case 'green':
      return '🟢';
    case 'yellow':
      return '🟡';
    case 'red':
      return '🔴';
    default:
      return '⚪';
  }
}

