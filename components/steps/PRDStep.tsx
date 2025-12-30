'use client';

import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { FileText, Plus, Trash2, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export function PRDStep() {
  const { 
    prdData, 
    updatePRDData, 
    setCurrentStep,
    jtbdData,
    preMortemData,
    mvpData,
    storyData,
    finalCheckData
  } = useStore();
  
  const [hasAutoFilled, setHasAutoFilled] = useState(false);

  // 自动填充功能
  const handleAutoFill = () => {
    // 从前面步骤提取数据
    const autoFilledData = {
      projectName: finalCheckData.projectName || prdData.projectName,
      oneLiner: finalCheckData.differentiation.oneLiner || jtbdData.restatement,
      targetUser: finalCheckData.user.description || jtbdData.user,
      problemToSolve: `${jtbdData.painPoint}\n\n现有方案：${jtbdData.alternativeSolution}`,
      coreFeatures: mvpData.p0Features.map(f => ({
        feature: f.feature,
        description: f.reason
      })),
      notDoingFeatures: [
        ...mvpData.notDoingList.features.map(f => ({
          feature: f.feature,
          reason: f.reason
        })),
        ...preMortemData.notDoingFeatures.map(f => ({
          feature: f,
          reason: '基于风险分析决定不做'
        }))
      ],
      userFlow: [
        {
          step: '1',
          action: storyData.userJourney.discovery.howToKnow,
          result: storyData.userJourney.discovery.firstReaction
        },
        {
          step: '2',
          action: storyData.userJourney.firstUse.firstAction,
          result: storyData.userJourney.firstUse.expectedFeeling
        },
        {
          step: '3',
          action: storyData.userJourney.coreFlow.repeatedAction,
          result: '完成核心任务'
        }
      ].filter(f => f.action),
      techConstraints: prdData.techConstraints,
      successCriteria: mvpData.verificationCriteria.completionTask ? [
        { criterion: `${mvpData.verificationCriteria.userCount} 个用户在 ${mvpData.verificationCriteria.timeframe} 内完成 ${mvpData.verificationCriteria.completionTask}` }
      ] : []
    };

    updatePRDData(autoFilledData);
    setHasAutoFilled(true);
  };

  // 首次进入自动填充
  useEffect(() => {
    if (!hasAutoFilled && !prdData.projectName && finalCheckData.projectName) {
      handleAutoFill();
    }
  }, [finalCheckData.projectName]);

  const addCoreFeature = () => {
    updatePRDData({
      coreFeatures: [...prdData.coreFeatures, { feature: '', description: '' }]
    });
  };

  const removeCoreFeature = (index: number) => {
    updatePRDData({
      coreFeatures: prdData.coreFeatures.filter((_, i) => i !== index)
    });
  };

  const updateCoreFeature = (index: number, field: 'feature' | 'description', value: string) => {
    const updated = [...prdData.coreFeatures];
    updated[index][field] = value;
    updatePRDData({ coreFeatures: updated });
  };

  const addNotDoingFeature = () => {
    updatePRDData({
      notDoingFeatures: [...prdData.notDoingFeatures, { feature: '', reason: '' }]
    });
  };

  const removeNotDoingFeature = (index: number) => {
    updatePRDData({
      notDoingFeatures: prdData.notDoingFeatures.filter((_, i) => i !== index)
    });
  };

  const updateNotDoingFeature = (index: number, field: 'feature' | 'reason', value: string) => {
    const updated = [...prdData.notDoingFeatures];
    updated[index][field] = value;
    updatePRDData({ notDoingFeatures: updated });
  };

  const addUserFlowStep = () => {
    updatePRDData({
      userFlow: [...prdData.userFlow, { step: '', action: '', result: '' }]
    });
  };

  const removeUserFlowStep = (index: number) => {
    updatePRDData({
      userFlow: prdData.userFlow.filter((_, i) => i !== index)
    });
  };

  const updateUserFlowStep = (index: number, field: 'step' | 'action' | 'result', value: string) => {
    const updated = [...prdData.userFlow];
    updated[index][field] = value;
    updatePRDData({ userFlow: updated });
  };

  const addSuccessCriterion = () => {
    updatePRDData({
      successCriteria: [...prdData.successCriteria, { criterion: '' }]
    });
  };

  const removeSuccessCriterion = (index: number) => {
    updatePRDData({
      successCriteria: prdData.successCriteria.filter((_, i) => i !== index)
    });
  };

  const updateSuccessCriterion = (index: number, value: string) => {
    const updated = [...prdData.successCriteria];
    updated[index].criterion = value;
    updatePRDData({ successCriteria: updated });
  };

  const isValid = 
    prdData.projectName.length > 0 &&
    prdData.oneLiner.length > 10 &&
    prdData.targetUser.length > 10 &&
    prdData.problemToSolve.length > 10 &&
    prdData.coreFeatures.length > 0 &&
    prdData.userFlow.length > 0 &&
    prdData.successCriteria.length > 0;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-indigo-500" />
            <h2 className="text-3xl font-bold">第六步：产品需求文档（PRD）</h2>
          </div>
          <Button onClick={handleAutoFill} variant="outline" size="sm">
            <Sparkles className="w-4 h-4 mr-2" />
            自动填充
          </Button>
        </div>
        <p className="text-slate-600 dark:text-slate-400">整合前面步骤，生成标准化PRD文档</p>
      </div>

      <Separator />

      {/* 项目名称 */}
      <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20">
        <label className="block text-sm font-semibold mb-2">项目名称 *</label>
        <Input
          placeholder="例如：极简待办"
          value={prdData.projectName}
          onChange={(e) => updatePRDData({ projectName: e.target.value })}
          className="text-lg font-medium"
        />
      </Card>

      {/* 一句话描述 */}
      <Card className="p-6">
        <label className="block text-sm font-semibold mb-2">一句话描述 *</label>
        <Textarea
          placeholder="用一句话说清楚这是什么、给谁用、解决什么问题"
          value={prdData.oneLiner}
          onChange={(e) => updatePRDData({ oneLiner: e.target.value })}
          className="min-h-[80px]"
        />
        <p className="text-xs text-slate-500 mt-2">
          例如：一个给自己用的极简待办清单网页，只有添加和勾选功能
        </p>
      </Card>

      {/* 目标用户 */}
      <Card className="p-6">
        <label className="block text-sm font-semibold mb-2">目标用户 *</label>
        <Textarea
          placeholder="谁会用这个？保留与产品相关的特征"
          value={prdData.targetUser}
          onChange={(e) => updatePRDData({ targetUser: e.target.value })}
          className="min-h-[80px]"
        />
        <p className="text-xs text-slate-500 mt-2">
          例如：我自己（职场人士，每天处理5-10件事务）
        </p>
      </Card>

      {/* 要解决的问题 */}
      <Card className="p-6">
        <label className="block text-sm font-semibold mb-2">要解决的问题 *</label>
        <Textarea
          placeholder="用户遇到了什么困扰？现有方案有什么不足？"
          value={prdData.problemToSolve}
          onChange={(e) => updatePRDData({ problemToSolve: e.target.value })}
          className="min-h-[120px]"
        />
      </Card>

      {/* 核心功能（P0） */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-semibold">核心功能（P0，必须有）*</label>
          <Button onClick={addCoreFeature} size="sm" variant="outline">
            <Plus className="w-4 h-4 mr-1" />
            添加功能
          </Button>
        </div>
        <div className="space-y-4">
          {prdData.coreFeatures.map((feature, index) => (
            <div key={index} className="p-4 border rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-start gap-2 mb-2">
                <Input
                  placeholder="功能名称"
                  value={feature.feature}
                  onChange={(e) => updateCoreFeature(index, 'feature', e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={() => removeCoreFeature(index)}
                  size="icon"
                  variant="ghost"
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Textarea
                placeholder="简要描述"
                value={feature.description}
                onChange={(e) => updateCoreFeature(index, 'description', e.target.value)}
                className="min-h-[60px]"
              />
            </div>
          ))}
          {prdData.coreFeatures.length === 0 && (
            <p className="text-sm text-slate-500 text-center py-4">
              点击"添加功能"按钮添加核心功能
            </p>
          )}
        </div>
      </Card>

      {/* 不做的功能 */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-semibold">不做的功能</label>
          <Button onClick={addNotDoingFeature} size="sm" variant="outline">
            <Plus className="w-4 h-4 mr-1" />
            添加
          </Button>
        </div>
        <div className="space-y-4">
          {prdData.notDoingFeatures.map((feature, index) => (
            <div key={index} className="p-4 border rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-start gap-2 mb-2">
                <Input
                  placeholder="不做的功能"
                  value={feature.feature}
                  onChange={(e) => updateNotDoingFeature(index, 'feature', e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={() => removeNotDoingFeature(index)}
                  size="icon"
                  variant="ghost"
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Input
                placeholder="原因"
                value={feature.reason}
                onChange={(e) => updateNotDoingFeature(index, 'reason', e.target.value)}
              />
            </div>
          ))}
        </div>
      </Card>

      {/* 用户流程 */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-semibold">用户流程 *</label>
          <Button onClick={addUserFlowStep} size="sm" variant="outline">
            <Plus className="w-4 h-4 mr-1" />
            添加步骤
          </Button>
        </div>
        <div className="space-y-4">
          {prdData.userFlow.map((flow, index) => (
            <div key={index} className="p-4 border rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-2 mb-3">
                <Input
                  placeholder="步骤号"
                  value={flow.step}
                  onChange={(e) => updateUserFlowStep(index, 'step', e.target.value)}
                  className="w-20"
                />
                <span className="text-sm font-medium">步骤</span>
                <Button
                  onClick={() => removeUserFlowStep(index)}
                  size="icon"
                  variant="ghost"
                  className="ml-auto text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-2">
                <Input
                  placeholder="用户动作（例如：打开网页）"
                  value={flow.action}
                  onChange={(e) => updateUserFlowStep(index, 'action', e.target.value)}
                />
                <Input
                  placeholder="看到结果（例如：看到任务列表）"
                  value={flow.result}
                  onChange={(e) => updateUserFlowStep(index, 'result', e.target.value)}
                />
              </div>
            </div>
          ))}
          {prdData.userFlow.length === 0 && (
            <p className="text-sm text-slate-500 text-center py-4">
              点击"添加步骤"按钮添加用户流程
            </p>
          )}
        </div>
      </Card>

      {/* 技术约束 */}
      <Card className="p-6">
        <label className="block text-sm font-semibold mb-4">技术约束</label>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium mb-2">技术栈</label>
            <Input
              placeholder="使用什么技术（例如：纯前端 HTML + CSS + JavaScript）"
              value={prdData.techConstraints.techStack}
              onChange={(e) => updatePRDData({
                techConstraints: { ...prdData.techConstraints, techStack: e.target.value }
              })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-2">数据存储</label>
            <Input
              placeholder="存在哪里（例如：浏览器 localStorage）"
              value={prdData.techConstraints.dataStorage}
              onChange={(e) => updatePRDData({
                techConstraints: { ...prdData.techConstraints, dataStorage: e.target.value }
              })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-2">界面语言</label>
            <Input
              placeholder="中文/英文"
              value={prdData.techConstraints.language}
              onChange={(e) => updatePRDData({
                techConstraints: { ...prdData.techConstraints, language: e.target.value }
              })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-2">其他限制</label>
            <Textarea
              placeholder="如有其他技术限制，请在此说明"
              value={prdData.techConstraints.otherLimits}
              onChange={(e) => updatePRDData({
                techConstraints: { ...prdData.techConstraints, otherLimits: e.target.value }
              })}
              className="min-h-[60px]"
            />
          </div>
        </div>
      </Card>

      {/* 成功标准 */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-semibold">成功标准 *</label>
          <Button onClick={addSuccessCriterion} size="sm" variant="outline">
            <Plus className="w-4 h-4 mr-1" />
            添加标准
          </Button>
        </div>
        <p className="text-xs text-slate-500 mb-4">完成这些就算做完了</p>
        <div className="space-y-3">
          {prdData.successCriteria.map((criterion, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                placeholder="成功标准"
                value={criterion.criterion}
                onChange={(e) => updateSuccessCriterion(index, e.target.value)}
                className="flex-1"
              />
              <Button
                onClick={() => removeSuccessCriterion(index)}
                size="icon"
                variant="ghost"
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          {prdData.successCriteria.length === 0 && (
            <p className="text-sm text-slate-500 text-center py-4">
              点击"添加标准"按钮添加成功标准
            </p>
          )}
        </div>
      </Card>

      {/* 验证提示 */}
      {!isValid && (
        <Card className="p-4 bg-amber-50 dark:bg-amber-900/20 border-amber-300">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            ⚠️ 请完善必填项（标记 * 的字段）和至少一个核心功能、用户流程、成功标准
          </p>
        </Card>
      )}

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={() => setCurrentStep(5)}>
          ← 上一步
        </Button>
        <Button
          onClick={() => {
            if (isValid) {
              alert('PRD文档已完成！现在可以导出完整文档了。');
            }
          }}
          size="lg"
          disabled={!isValid}
          className="min-w-[200px]"
        >
          {isValid ? '✅ 完成PRD' : '完善后继续'}
        </Button>
      </div>
    </div>
  );
}

