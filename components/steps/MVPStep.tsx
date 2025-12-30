'use client';

import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Target, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

export function MVPStep() {
  const { mvpData, updateMVPData, setCurrentStep } = useStore();
  const [newFeature, setNewFeature] = useState('');

  const addFeature = () => {
    if (newFeature.trim()) {
      updateMVPData({
        allFeatures: [
          ...mvpData.allFeatures,
          {
            feature: newFeature.trim(),
            canWorkWithout: true,
            verifiesHypothesis: false,
            neededFirstTime: false,
            priority: 'P2',
            reason: '',
          },
        ],
      });
      setNewFeature('');
    }
  };

  const updateFeature = (index: number, updates: any) => {
    const updated = [...mvpData.allFeatures];
    const feature = { ...updated[index], ...updates };
    
    // Auto-calculate priority
    if (!feature.canWorkWithout && feature.verifiesHypothesis && feature.neededFirstTime) {
      feature.priority = 'P0';
    } else if ((!feature.canWorkWithout || feature.verifiesHypothesis) && feature.neededFirstTime) {
      feature.priority = 'P1';
    } else {
      feature.priority = 'P2';
    }
    
    updated[index] = feature;
    updateMVPData({ allFeatures: updated });
  };

  const removeFeature = (index: number) => {
    updateMVPData({
      allFeatures: mvpData.allFeatures.filter((_, i) => i !== index),
    });
  };

  const p0Features = mvpData.allFeatures.filter((f) => f.priority === 'P0');
  const p1Features = mvpData.allFeatures.filter((f) => f.priority === 'P1');
  const p2Features = mvpData.allFeatures.filter((f) => f.priority === 'P2');

  const confirmP0Features = () => {
    updateMVPData({
      p0Features: p0Features.map((f) => ({ feature: f.feature, reason: f.reason || '核心必需' })),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Target className="w-8 h-8 text-purple-500" />
          <h2 className="text-3xl font-bold">第三步：MVP减法思维</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400">聚焦核心功能，实现最小可行产品</p>
      </div>

      <Separator />

      {/* Core Hypothesis */}
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20">
        <h3 className="text-lg font-semibold mb-3">核心假设</h3>
        <Textarea
          placeholder={`我假设：
[某类用户] 存在 [某个问题/需求]，
他们愿意使用 [我的解决方案] 来 [完成某个任务]，
因为它比现有方案 [更快/更简单/更便宜/更有效]。`}
          value={mvpData.coreHypothesis}
          onChange={(e) => updateMVPData({ coreHypothesis: e.target.value })}
          className="min-h-[120px] bg-white dark:bg-slate-900"
        />
      </Card>

      {/* Verification Criteria */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-3">验证标准</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">如果满足以下条件，则说明假设成立：</p>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">用户数量</label>
            <Input
              type="number"
              placeholder="例如：10"
              value={mvpData.verificationCriteria.userCount || ''}
              onChange={(e) =>
                updateMVPData({
                  verificationCriteria: {
                    ...mvpData.verificationCriteria,
                    userCount: parseInt(e.target.value) || 0,
                  },
                })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">时间范围</label>
            <Input
              placeholder="例如：2周"
              value={mvpData.verificationCriteria.timeframe}
              onChange={(e) =>
                updateMVPData({
                  verificationCriteria: {
                    ...mvpData.verificationCriteria,
                    timeframe: e.target.value,
                  },
                })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">完成任务</label>
            <Input
              placeholder="例如：添加10条任务"
              value={mvpData.verificationCriteria.completionTask}
              onChange={(e) =>
                updateMVPData({
                  verificationCriteria: {
                    ...mvpData.verificationCriteria,
                    completionTask: e.target.value,
                  },
                })
              }
            />
          </div>
        </div>
      </Card>

      {/* Feature List */}
      <div>
        <h3 className="text-lg font-semibold mb-3">功能清单与优先级</h3>
        
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="添加一个功能..."
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addFeature()}
          />
          <Button onClick={addFeature}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-3">
          {mvpData.allFeatures.map((feature, index) => (
            <Card key={index} className="p-4">
              <div className="flex gap-2 mb-3">
                <Input
                  value={feature.feature}
                  onChange={(e) => updateFeature(index, { feature: e.target.value })}
                  placeholder="功能描述"
                  className="flex-1"
                />
                <Badge
                  variant={
                    feature.priority === 'P0'
                      ? 'destructive'
                      : feature.priority === 'P1'
                      ? 'default'
                      : 'secondary'
                  }
                >
                  {feature.priority}
                </Badge>
                <Button variant="ghost" size="sm" onClick={() => removeFeature(index)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={!feature.canWorkWithout}
                    onChange={(e) =>
                      updateFeature(index, { canWorkWithout: !e.target.checked })
                    }
                  />
                  <span>没有它不能用</span>
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={feature.verifiesHypothesis}
                    onChange={(e) =>
                      updateFeature(index, { verifiesHypothesis: e.target.checked })
                    }
                  />
                  <span>验证核心假设</span>
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={feature.neededFirstTime}
                    onChange={(e) =>
                      updateFeature(index, { neededFirstTime: e.target.checked })
                    }
                  />
                  <span>首次使用需要</span>
                </label>
              </div>

              {feature.priority === 'P0' && (
                <Textarea
                  placeholder="说明为什么这是P0功能..."
                  value={feature.reason}
                  onChange={(e) => updateFeature(index, { reason: e.target.value })}
                  className="min-h-[60px] mt-2"
                />
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* P0 Summary */}
      {p0Features.length > 0 && (
        <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
          <h3 className="text-lg font-semibold mb-3">P0 功能汇总（最多3-5个）</h3>
          {p0Features.length > 5 && (
            <div className="mb-4 p-3 bg-amber-100 dark:bg-amber-900/20 rounded text-sm text-amber-800 dark:text-amber-200">
              ⚠️ 警告：P0功能超过5个！建议重新审视核心假设，聚焦更少的功能。
            </div>
          )}
          <div className="space-y-2">
            {p0Features.map((feature, index) => (
              <div key={index} className="p-3 bg-white dark:bg-slate-900 rounded">
                <p className="font-medium">{feature.feature}</p>
                {feature.reason && <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">理由：{feature.reason}</p>}
              </div>
            ))}
          </div>
          <Button onClick={confirmP0Features} className="w-full mt-4">
            确认P0功能
          </Button>
        </Card>
      )}

      {/* Not Doing List */}
      <Card className="p-6 bg-slate-50 dark:bg-slate-800/50">
        <h3 className="text-lg font-semibold mb-4">不做清单（V1版本）</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">不做的功能</label>
            <p className="text-xs text-slate-500 mb-2">P2优先级的功能应该考虑加入不做清单</p>
            {mvpData.notDoingList.features.map((item, index) => (
              <Card key={index} className="p-3 mb-2">
                <div className="flex justify-between items-start mb-2">
                  <Input
                    value={item.feature}
                    onChange={(e) => {
                      const updated = [...mvpData.notDoingList.features];
                      updated[index].feature = e.target.value;
                      updateMVPData({
                        notDoingList: { ...mvpData.notDoingList, features: updated },
                      });
                    }}
                    placeholder="功能名称"
                    className="flex-1 mr-2"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      updateMVPData({
                        notDoingList: {
                          ...mvpData.notDoingList,
                          features: mvpData.notDoingList.features.filter((_, i) => i !== index),
                        },
                      });
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <Input
                  value={item.reason}
                  onChange={(e) => {
                    const updated = [...mvpData.notDoingList.features];
                    updated[index].reason = e.target.value;
                    updateMVPData({
                      notDoingList: { ...mvpData.notDoingList, features: updated },
                    });
                  }}
                  placeholder="不做的理由"
                  className="mb-2"
                />
                <Input
                  value={item.reconsiderWhen}
                  onChange={(e) => {
                    const updated = [...mvpData.notDoingList.features];
                    updated[index].reconsiderWhen = e.target.value;
                    updateMVPData({
                      notDoingList: { ...mvpData.notDoingList, features: updated },
                    });
                  }}
                  placeholder="何时重新考虑"
                />
              </Card>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                updateMVPData({
                  notDoingList: {
                    ...mvpData.notDoingList,
                    features: [
                      ...mvpData.notDoingList.features,
                      { feature: '', reason: '', reconsiderWhen: '' },
                    ],
                  },
                });
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              添加不做的功能
            </Button>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={() => setCurrentStep(2)}>
          ← 上一步
        </Button>
        <Button
          onClick={() => setCurrentStep(4)}
          disabled={p0Features.length === 0 || p0Features.length > 5}
          size="lg"
        >
          {p0Features.length === 0
            ? '请至少定义1个P0功能'
            : p0Features.length > 5
            ? 'P0功能过多，需要精简'
            : '下一步 →'}
        </Button>
      </div>
    </div>
  );
}

