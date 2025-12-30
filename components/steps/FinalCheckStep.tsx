'use client';

import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, Circle } from 'lucide-react';
import { useEffect } from 'react';

export function FinalCheckStep() {
  const { finalCheckData, updateFinalCheckData, setCurrentStep } = useStore();

  // Auto-calculate scores
  useEffect(() => {
    // User score
    let userScore: 'green' | 'yellow' | 'red' = 'red';
    if (
      finalCheckData.user.description.length > 10 &&
      finalCheckData.user.name.length > 0 &&
      finalCheckData.user.canContact
    ) {
      userScore = 'green';
    } else if (finalCheckData.user.description.length > 10 || finalCheckData.user.name.length > 0) {
      userScore = 'yellow';
    }

    // Pain point score
    let painPointScore: 'green' | 'yellow' | 'red' = 'red';
    const painPointChecks =
      (finalCheckData.painPoint.hasEmotion ? 1 : 0) +
      (finalCheckData.painPoint.isHappening ? 1 : 0) +
      (finalCheckData.painPoint.willingToPay ? 1 : 0);
    const painPointCalculated =
      finalCheckData.painPoint.frequency * finalCheckData.painPoint.severity;
    
    if (painPointChecks === 3 && painPointCalculated >= 16) {
      painPointScore = 'green';
    } else if (painPointChecks >= 2 || painPointCalculated >= 9) {
      painPointScore = 'yellow';
    }

    // Differentiation score
    let differentiationScore: 'green' | 'yellow' | 'red' = 'red';
    if (
      finalCheckData.differentiation.existingSolution.length > 10 &&
      finalCheckData.differentiation.myDifference.length > 10 &&
      finalCheckData.differentiation.oneLiner.length > 10
    ) {
      differentiationScore = 'green';
    } else if (
      finalCheckData.differentiation.existingSolution.length > 5 ||
      finalCheckData.differentiation.myDifference.length > 5
    ) {
      differentiationScore = 'yellow';
    }

    const canStart = userScore === 'green' && painPointScore === 'green' && differentiationScore === 'green';

    // Only update if values have changed to avoid infinite loop
    if (
      finalCheckData.painPoint.score !== painPointCalculated ||
      finalCheckData.userScore !== userScore ||
      finalCheckData.painPointScore !== painPointScore ||
      finalCheckData.differentiationScore !== differentiationScore ||
      finalCheckData.canStart !== canStart
    ) {
      updateFinalCheckData({
        painPoint: { ...finalCheckData.painPoint, score: painPointCalculated },
        userScore,
        painPointScore,
        differentiationScore,
        canStart,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    finalCheckData.user.description,
    finalCheckData.user.name,
    finalCheckData.user.canContact,
    finalCheckData.painPoint.hasEmotion,
    finalCheckData.painPoint.isHappening,
    finalCheckData.painPoint.willingToPay,
    finalCheckData.painPoint.frequency,
    finalCheckData.painPoint.severity,
    finalCheckData.differentiation.existingSolution,
    finalCheckData.differentiation.myDifference,
    finalCheckData.differentiation.oneLiner,
  ]);

  const getScoreColor = (score: 'green' | 'yellow' | 'red') => {
    switch (score) {
      case 'green':
        return 'bg-green-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'red':
        return 'bg-red-500';
    }
  };

  const getScoreEmoji = (score: 'green' | 'yellow' | 'red') => {
    switch (score) {
      case 'green':
        return '🟢';
      case 'yellow':
        return '🟡';
      case 'red':
        return '🔴';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle className="w-8 h-8 text-red-500" />
          <h2 className="text-3xl font-bold">第五步：灵魂三问自检</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400">最后的检验，确保万无一失</p>
      </div>

      <Separator />

      {/* Project Name */}
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20">
        <label className="block text-sm font-semibold mb-2">项目名称</label>
        <Input
          placeholder="给你的项目一个正式的名称"
          value={finalCheckData.projectName}
          onChange={(e) => updateFinalCheckData({ projectName: e.target.value })}
          className="text-lg font-medium"
        />
      </Card>

      {/* Question 1: Who is the user? */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">❶ 用户是谁？</h3>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getScoreColor(finalCheckData.userScore)}`}>
            <span className="text-white text-xl">{getScoreEmoji(finalCheckData.userScore)}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">一句话描述</label>
            <Textarea
              placeholder="例如：25-35岁的职场人士，有内容创作需求但不懂技术"
              value={finalCheckData.user.description}
              onChange={(e) =>
                updateFinalCheckData({
                  user: { ...finalCheckData.user, description: e.target.value },
                })
              }
              className="min-h-[80px]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">用户的名字（虚构）</label>
            <Input
              placeholder="例如：王小美"
              value={finalCheckData.user.name}
              onChange={(e) =>
                updateFinalCheckData({
                  user: { ...finalCheckData.user, name: e.target.value },
                })
              }
            />
          </div>

          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={finalCheckData.user.canContact}
                onChange={(e) =>
                  updateFinalCheckData({
                    user: { ...finalCheckData.user, canContact: e.target.checked },
                  })
                }
                className="w-4 h-4"
              />
              <span className="text-sm font-medium">能给TA发微信吗？（能接触到真实用户）</span>
            </label>
          </div>
        </div>
      </Card>

      {/* Question 2: Where is the pain point? */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">❷ 痛点在哪？</h3>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getScoreColor(finalCheckData.painPointScore)}`}>
            <span className="text-white text-xl">{getScoreEmoji(finalCheckData.painPointScore)}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">表面需求</label>
            <Textarea
              placeholder="用户说他需要什么？例如：需要一个简单的工具"
              value={finalCheckData.painPoint.surface}
              onChange={(e) =>
                updateFinalCheckData({
                  painPoint: { ...finalCheckData.painPoint, surface: e.target.value },
                })
              }
              className="min-h-[60px]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">深层痛点（带情绪）</label>
            <Textarea
              placeholder="真实的痛苦是什么？例如：每次想找资料都找不到，非常焦虑"
              value={finalCheckData.painPoint.deep}
              onChange={(e) =>
                updateFinalCheckData({
                  painPoint: { ...finalCheckData.painPoint, deep: e.target.value },
                })
              }
              className="min-h-[80px]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-3">痛点验证</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={finalCheckData.painPoint.hasEmotion}
                  onChange={(e) =>
                    updateFinalCheckData({
                      painPoint: { ...finalCheckData.painPoint, hasEmotion: e.target.checked },
                    })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm">有负面情绪（焦虑/烦躁/尴尬）</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={finalCheckData.painPoint.isHappening}
                  onChange={(e) =>
                    updateFinalCheckData({
                      painPoint: { ...finalCheckData.painPoint, isHappening: e.target.checked },
                    })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm">正在发生（这周遇到过）</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={finalCheckData.painPoint.willingToPay}
                  onChange={(e) =>
                    updateFinalCheckData({
                      painPoint: { ...finalCheckData.painPoint, willingToPay: e.target.checked },
                    })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm">愿意付出（会立刻用解决方案）</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">痛点强度</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs mb-2">频率（1-5）</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={finalCheckData.painPoint.frequency}
                  onChange={(e) =>
                    updateFinalCheckData({
                      painPoint: {
                        ...finalCheckData.painPoint,
                        frequency: parseInt(e.target.value) || 1,
                      },
                    })
                  }
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-xs mb-2">严重程度（1-5）</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={finalCheckData.painPoint.severity}
                  onChange={(e) =>
                    updateFinalCheckData({
                      painPoint: {
                        ...finalCheckData.painPoint,
                        severity: parseInt(e.target.value) || 1,
                      },
                    })
                  }
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>
            <div className="mt-3 p-3 bg-slate-100 dark:bg-slate-800 rounded text-center">
              <span className="text-sm">痛点强度得分：</span>
              <span className="text-2xl font-bold ml-2">
                {finalCheckData.painPoint.frequency} × {finalCheckData.painPoint.severity} ={' '}
                {finalCheckData.painPoint.score}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Question 3: Why choose you? */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">❸ 为什么选你？</h3>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getScoreColor(finalCheckData.differentiationScore)}`}>
            <span className="text-white text-xl">{getScoreEmoji(finalCheckData.differentiationScore)}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">现有解决方案</label>
            <Textarea
              placeholder="用户现在用什么？例如：Excel手动记录、付费的SaaS工具"
              value={finalCheckData.differentiation.existingSolution}
              onChange={(e) =>
                updateFinalCheckData({
                  differentiation: {
                    ...finalCheckData.differentiation,
                    existingSolution: e.target.value,
                  },
                })
              }
              className="min-h-[80px]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">我的差异点</label>
            <Textarea
              placeholder="你的方案有什么不同？例如：完全免费、专为中国用户设计、10秒上手"
              value={finalCheckData.differentiation.myDifference}
              onChange={(e) =>
                updateFinalCheckData({
                  differentiation: {
                    ...finalCheckData.differentiation,
                    myDifference: e.target.value,
                  },
                })
              }
              className="min-h-[80px]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">一句话总结</label>
            <Textarea
              placeholder="用户应该选我，因为 _______________"
              value={finalCheckData.differentiation.oneLiner}
              onChange={(e) =>
                updateFinalCheckData({
                  differentiation: {
                    ...finalCheckData.differentiation,
                    oneLiner: e.target.value,
                  },
                })
              }
              className="min-h-[60px]"
            />
          </div>
        </div>
      </Card>

      {/* Final Result */}
      <Card className={`p-8 ${finalCheckData.canStart ? 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-300' : 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-300'}`}>
        <h3 className="text-2xl font-bold mb-4 text-center">自检结果</h3>
        
        <div className="flex justify-center gap-8 mb-6">
          <div className="text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 ${getScoreColor(finalCheckData.userScore)}`}>
              <span className="text-3xl">{getScoreEmoji(finalCheckData.userScore)}</span>
            </div>
            <p className="text-sm font-medium">用户是谁</p>
          </div>
          <div className="text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 ${getScoreColor(finalCheckData.painPointScore)}`}>
              <span className="text-3xl">{getScoreEmoji(finalCheckData.painPointScore)}</span>
            </div>
            <p className="text-sm font-medium">痛点在哪</p>
          </div>
          <div className="text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 ${getScoreColor(finalCheckData.differentiationScore)}`}>
              <span className="text-3xl">{getScoreEmoji(finalCheckData.differentiationScore)}</span>
            </div>
            <p className="text-sm font-medium">为什么选你</p>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="text-center">
          <p className="text-lg font-semibold mb-2">
            {finalCheckData.canStart ? '✅ 可以开始开发了！' : '⚠️ 还需要完善'}
          </p>
          {!finalCheckData.canStart && (
            <div className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
              {finalCheckData.userScore !== 'green' && <p>• 重新审视目标用户定义</p>}
              {finalCheckData.painPointScore !== 'green' && <p>• 深入挖掘用户痛点</p>}
              {finalCheckData.differentiationScore !== 'green' && <p>• 强化产品差异化</p>}
            </div>
          )}
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={() => setCurrentStep(4)}>
          ← 上一步
        </Button>
        <Button
          onClick={() => {
            if (finalCheckData.canStart) {
              setCurrentStep(6);
            }
          }}
          size="lg"
          disabled={!finalCheckData.canStart}
          className="min-w-[200px]"
        >
          {finalCheckData.canStart ? '下一步：生成PRD →' : '完善后继续'}
        </Button>
      </div>
    </div>
  );
}

