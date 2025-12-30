'use client';

import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { AlertTriangle, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

export function PreMortemStep() {
  const { preMortemData, updatePreMortemData, setCurrentStep } = useStore();
  const [newFailureReason, setNewFailureReason] = useState('');
  const [newFailureScenario, setNewFailureScenario] = useState('');

  const addFailureScenario = () => {
    if (newFailureScenario.trim()) {
      updatePreMortemData({
        failureScenario: [...preMortemData.failureScenario, newFailureScenario.trim()],
      });
      setNewFailureScenario('');
    }
  };

  const removeFailureScenario = (index: number) => {
    updatePreMortemData({
      failureScenario: preMortemData.failureScenario.filter((_, i) => i !== index),
    });
  };

  const addFailureReason = () => {
    if (newFailureReason.trim()) {
      updatePreMortemData({
        failureReasons: [
          ...preMortemData.failureReasons,
          {
            reason: newFailureReason.trim(),
            type: 'requirement',
            possibility: 'medium',
            severity: 'medium',
            priority: 'should',
          },
        ],
      });
      setNewFailureReason('');
    }
  };

  const removeFailureReason = (index: number) => {
    updatePreMortemData({
      failureReasons: preMortemData.failureReasons.filter((_, i) => i !== index),
    });
  };

  const updateFailureReason = (index: number, updates: any) => {
    const updated = [...preMortemData.failureReasons];
    updated[index] = { ...updated[index], ...updates };
    updatePreMortemData({ failureReasons: updated });
  };

  const addPreventionMeasure = (reason: string) => {
    updatePreMortemData({
      preventionMeasures: [
        ...preMortemData.preventionMeasures,
        { reason, measure: '', implementation: '' },
      ],
    });
  };

  const updatePreventionMeasure = (index: number, updates: any) => {
    const updated = [...preMortemData.preventionMeasures];
    updated[index] = { ...updated[index], ...updates };
    updatePreMortemData({ preventionMeasures: updated });
  };

  const removePreventionMeasure = (index: number) => {
    updatePreMortemData({
      preventionMeasures: preMortemData.preventionMeasures.filter((_, i) => i !== index),
    });
  };

  const addCoreFeature = (text: string) => {
    if (text.trim()) {
      updatePreMortemData({
        coreFeatures: [...preMortemData.coreFeatures, text.trim()],
      });
    }
  };

  const addSafeguardFeature = (text: string) => {
    if (text.trim()) {
      updatePreMortemData({
        safeguardFeatures: [...preMortemData.safeguardFeatures, text.trim()],
      });
    }
  };

  const highPriorityReasons = preMortemData.failureReasons.filter((r) => r.priority !== 'accept');

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <AlertTriangle className="w-8 h-8 text-orange-500" />
          <h2 className="text-3xl font-bold">第二步：Pre-mortem分析</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400">用失败思维预见问题并提前预防</p>
      </div>

      <Separator />

      {/* Project Info */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">项目名称</label>
          <Input
            placeholder="给你的项目起个名字"
            value={preMortemData.projectName}
            onChange={(e) => updatePreMortemData({ projectName: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">失败时间设定</label>
          <select
            className="w-full p-2 border rounded-md"
            value={preMortemData.timeframe}
            onChange={(e) => updatePreMortemData({ timeframe: e.target.value })}
          >
            <option value="1个月">1个月</option>
            <option value="3个月">3个月</option>
            <option value="6个月">6个月</option>
            <option value="1年">1年</option>
          </select>
        </div>
      </div>

      {/* Failure Scenario */}
      <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 border-red-200 dark:border-red-800">
        <h3 className="text-lg font-semibold mb-3 text-red-900 dark:text-red-100">
          失败场景设定
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          现在是 <strong>{preMortemData.timeframe}</strong> 后，这个项目已经彻底失败了。具体表现是：
        </p>
        
        <div className="space-y-2 mb-3">
          {preMortemData.failureScenario.map((scenario, index) => (
            <div key={index} className="flex items-center gap-2 bg-white dark:bg-slate-900 p-3 rounded">
              <span className="flex-1 text-sm">{scenario}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeFailureScenario(index)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="例如：我已经不再使用它"
            value={newFailureScenario}
            onChange={(e) => setNewFailureScenario(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addFailureScenario()}
          />
          <Button onClick={addFailureScenario}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      {/* Failure Reasons */}
      <div>
        <h3 className="text-lg font-semibold mb-3">失败原因列举（至少5条）</h3>
        
        <div className="space-y-3 mb-3">
          {preMortemData.failureReasons.map((reason, index) => (
            <Card key={index} className="p-4">
              <div className="flex gap-2 mb-3">
                <Input
                  value={reason.reason}
                  onChange={(e) => updateFailureReason(index, { reason: e.target.value })}
                  placeholder="失败原因"
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFailureReason(index)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="grid grid-cols-4 gap-2 text-xs">
                <div>
                  <label className="block mb-1">类型</label>
                  <select
                    className="w-full p-1 border rounded"
                    value={reason.type}
                    onChange={(e) => updateFailureReason(index, { type: e.target.value })}
                  >
                    <option value="requirement">需求</option>
                    <option value="tech">技术</option>
                    <option value="scenario">场景</option>
                    <option value="habit">习惯</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1">可能性</label>
                  <select
                    className="w-full p-1 border rounded"
                    value={reason.possibility}
                    onChange={(e) => updateFailureReason(index, { possibility: e.target.value })}
                  >
                    <option value="high">高</option>
                    <option value="medium">中</option>
                    <option value="low">低</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1">严重性</label>
                  <select
                    className="w-full p-1 border rounded"
                    value={reason.severity}
                    onChange={(e) => updateFailureReason(index, { severity: e.target.value })}
                  >
                    <option value="high">高</option>
                    <option value="medium">中</option>
                    <option value="low">低</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1">优先级</label>
                  <select
                    className="w-full p-1 border rounded"
                    value={reason.priority}
                    onChange={(e) => updateFailureReason(index, { priority: e.target.value })}
                  >
                    <option value="must">⚠️ 必须解决</option>
                    <option value="should">⚡ 应该解决</option>
                    <option value="accept">✓ 可以接受</option>
                  </select>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="添加一个失败原因..."
            value={newFailureReason}
            onChange={(e) => setNewFailureReason(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addFailureReason()}
          />
          <Button onClick={addFailureReason}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Prevention Measures */}
      {highPriorityReasons.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">预防措施（针对高优先级问题）</h3>
          
          <div className="space-y-4">
            {highPriorityReasons.map((reason, reasonIndex) => {
              const existingMeasure = preMortemData.preventionMeasures.find(
                (m) => m.reason === reason.reason
              );
              const measureIndex = preMortemData.preventionMeasures.findIndex(
                (m) => m.reason === reason.reason
              );

              if (!existingMeasure) {
                return (
                  <Card key={reasonIndex} className="p-4 bg-amber-50 dark:bg-amber-950/20">
                    <p className="text-sm font-medium mb-2">{reason.reason}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addPreventionMeasure(reason.reason)}
                    >
                      添加预防措施
                    </Button>
                  </Card>
                );
              }

              return (
                <Card key={reasonIndex} className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <p className="text-sm font-medium">{reason.reason}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removePreventionMeasure(measureIndex)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Textarea
                      placeholder="预防措施..."
                      value={existingMeasure.measure}
                      onChange={(e) =>
                        updatePreventionMeasure(measureIndex, { measure: e.target.value })
                      }
                      className="min-h-[60px]"
                    />
                    <Textarea
                      placeholder="如何落实到需求..."
                      value={existingMeasure.implementation}
                      onChange={(e) =>
                        updatePreventionMeasure(measureIndex, { implementation: e.target.value })
                      }
                      className="min-h-[60px]"
                    />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Updated Requirements */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/20 dark:to-teal-950/20">
        <h3 className="text-lg font-semibold mb-4">更新后的需求描述</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">核心功能（必须有）</label>
            {preMortemData.coreFeatures.map((feature, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <Input value={feature} readOnly />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    updatePreMortemData({
                      coreFeatures: preMortemData.coreFeatures.filter((_, i) => i !== index),
                    })
                  }
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Input
              placeholder="输入核心功能，按回车添加"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  addCoreFeature(e.currentTarget.value);
                  e.currentTarget.value = '';
                }
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">保障性功能（防止失败）</label>
            {preMortemData.safeguardFeatures.map((feature, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <Input value={feature} readOnly />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    updatePreMortemData({
                      safeguardFeatures: preMortemData.safeguardFeatures.filter((_, i) => i !== index),
                    })
                  }
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Input
              placeholder="输入保障性功能，按回车添加"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  addSafeguardFeature(e.currentTarget.value);
                  e.currentTarget.value = '';
                }
              }}
            />
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={() => setCurrentStep(1)}>
          ← 上一步
        </Button>
        <Button
          onClick={() => setCurrentStep(3)}
          disabled={preMortemData.failureReasons.length < 5}
          size="lg"
        >
          {preMortemData.failureReasons.length >= 5 ? '下一步 →' : '至少需要5个失败原因'}
        </Button>
      </div>
    </div>
  );
}

