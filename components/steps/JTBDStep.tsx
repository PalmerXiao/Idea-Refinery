'use client';

import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Lightbulb, CheckCircle, XCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export function JTBDStep() {
  const { jtbdData, updateJTBDData, setCurrentStep } = useStore();
  const [validationResults, setValidationResults] = useState({
    userSpecific: false,
    contextClear: false,
    taskIsVerb: false,
    hasEmotion: false,
    knowsAlternative: false,
    painPointReal: false,
  });

  useEffect(() => {
    setValidationResults({
      userSpecific: jtbdData.user.length > 10 && !jtbdData.user.includes('所有人'),
      contextClear: jtbdData.context.length > 10,
      taskIsVerb: jtbdData.task.length > 5,
      hasEmotion: jtbdData.expectedResult.length > 10,
      knowsAlternative: jtbdData.alternativeSolution.length > 5,
      painPointReal: jtbdData.painPoint.length > 10,
    });
  }, [jtbdData]);

  const allValid = Object.values(validationResults).every((v) => v);

  const handleNext = () => {
    if (allValid) {
      setCurrentStep(2);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Lightbulb className="w-8 h-8 text-blue-500" />
          <h2 className="text-3xl font-bold">第一步：JTBD框架</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          思考你到底要解决一个什么问题，基于任务视角从第一性原理出发
        </p>
      </div>

      <Separator />

      {/* Original Idea */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
        <label className="block text-sm font-semibold mb-2 text-blue-900 dark:text-blue-100">
          我的原始想法
        </label>
        <Textarea
          placeholder="我想做一个 _______________"
          value={jtbdData.originalIdea}
          onChange={(e) => updateJTBDData({ originalIdea: e.target.value })}
          className="min-h-[100px] bg-white dark:bg-slate-900"
        />
      </Card>

      {/* JTBD Questions */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">JTBD任务描述</h3>

        <div>
          <label className="block text-sm font-medium mb-2">用户是谁？</label>
          <Textarea
            placeholder="描述具体的人，不是'所有人'。例如：上班族，每天通勤时在手机上看电子书"
            value={jtbdData.user}
            onChange={(e) => updateJTBDData({ user: e.target.value })}
            className="min-h-[80px]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">情境是什么？</label>
          <Textarea
            placeholder="什么时候、什么情况下会用到？例如：看书时遇到好句子想记下来"
            value={jtbdData.context}
            onChange={(e) => updateJTBDData({ context: e.target.value })}
            className="min-h-[80px]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">要完成什么任务？</label>
          <Textarea
            placeholder="用户真正想达成的目标是什么？例如：保存书中的精华内容，日后能快速找到和回顾"
            value={jtbdData.task}
            onChange={(e) => updateJTBDData({ task: e.target.value })}
            className="min-h-[80px]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">期望的结果/感受是什么？</label>
          <Textarea
            placeholder="功能层面 + 情感层面。例如：读完的书有沉淀，不是看完就忘；觉得时间没白花，有成就感"
            value={jtbdData.expectedResult}
            onChange={(e) => updateJTBDData({ expectedResult: e.target.value })}
            className="min-h-[80px]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">目前的替代方案？</label>
          <Textarea
            placeholder="用户现在怎么解决这个问题？例如：微信收藏、手机备忘录、读书App自带的划线功能"
            value={jtbdData.alternativeSolution}
            onChange={(e) => updateJTBDData({ alternativeSolution: e.target.value })}
            className="min-h-[80px]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">替代方案的痛点？</label>
          <Textarea
            placeholder="现有方案哪里不好用？例如：微信收藏找不到、备忘录没分类、App划线导出麻烦"
            value={jtbdData.painPoint}
            onChange={(e) => updateJTBDData({ painPoint: e.target.value })}
            className="min-h-[80px]"
          />
        </div>
      </div>

      {/* Restatement */}
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-purple-200 dark:border-purple-800">
        <label className="block text-sm font-semibold mb-2 text-purple-900 dark:text-purple-100">
          重新表述（用一段话总结）
        </label>
        <Textarea
          placeholder={`当 [某类用户] 在 [某个情境] 下，
他们想要 [完成某个任务]，
以便于 [获得某种结果/感受]。

目前他们的方案是 [现有解决方式]，
但这个方案的问题是 [痛点]。`}
          value={jtbdData.restatement}
          onChange={(e) => updateJTBDData({ restatement: e.target.value })}
          className="min-h-[150px] bg-white dark:bg-slate-900"
        />
      </Card>

      {/* Validation Checklist */}
      <Card className="p-6 bg-slate-50 dark:bg-slate-800/50">
        <h3 className="text-lg font-semibold mb-4">任务描述检验清单</h3>
        <div className="space-y-3">
          <ChecklistItem
            label="用户具体吗？不是所有人，而是有具体特征的人"
            checked={validationResults.userSpecific}
          />
          <ChecklistItem label="情境明确吗？说清楚了是什么时间什么情况下" checked={validationResults.contextClear} />
          <ChecklistItem
            label="任务是动词吗？是完成某事而不是拥有某功能"
            checked={validationResults.taskIsVerb}
          />
          <ChecklistItem
            label="包含情感层面吗？不只是功能需要，还有心理需求"
            checked={validationResults.hasEmotion}
          />
          <ChecklistItem label="知道替代方案吗？了解用户现在怎么解决" checked={validationResults.knowsAlternative} />
          <ChecklistItem
            label="痛点真实吗？替代方案的问题是你观察到的，不是想象的"
            checked={validationResults.painPointReal}
          />
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <Button onClick={handleNext} disabled={!allValid} size="lg" className="min-w-[150px]">
          {allValid ? '下一步 →' : '请完成所有必填项'}
        </Button>
      </div>

      {!allValid && (
        <p className="text-sm text-amber-600 dark:text-amber-400 text-center">
          💡 提示：完成所有问题并通过检验清单后，即可进入下一步
        </p>
      )}
    </div>
  );
}

function ChecklistItem({ label, checked }: { label: string; checked: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5">
        {checked ? (
          <CheckCircle className="w-5 h-5 text-green-500" />
        ) : (
          <XCircle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
        )}
      </div>
      <span className={`text-sm ${checked ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400'}`}>
        {label}
      </span>
    </div>
  );
}

