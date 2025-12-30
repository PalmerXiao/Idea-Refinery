'use client';

import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen } from 'lucide-react';

export function StoryStep() {
  const { storyData, updateStoryData, setCurrentStep } = useStore();

  const updateUserStory = (updates: any) => {
    updateStoryData({
      userStory: { ...storyData.userStory, ...updates },
    });
  };

  const updateUserPersona = (updates: any) => {
    updateStoryData({
      userPersona: { ...storyData.userPersona, ...updates },
    });
  };

  const updateUserJourney = (stage: string, updates: any) => {
    updateStoryData({
      userJourney: {
        ...storyData.userJourney,
        [stage]: { ...storyData.userJourney[stage as keyof typeof storyData.userJourney], ...updates },
      },
    });
  };

  const generateFinalPrompt = () => {
    const prompt = `我想做 ${storyData.userPersona.name || '[项目名称]'}，先介绍一下背景：

## 我是谁
${storyData.userPersona.basicInfo}
技术水平：${storyData.userPersona.techLevel}
${storyData.userPersona.oneLiner}

## 我的现状
${storyData.userPersona.typicalScenario}
当前方案：${storyData.userPersona.currentSolution}
失败经历：${storyData.userPersona.failureExperience}

## 我的痛点
表面需求：${storyData.userPersona.surfaceNeed}
真实恐惧：${storyData.userPersona.deepFear}
深层渴望：${storyData.userPersona.deepDesire}

## 我的期望
${storyData.userStory.ending}

## 用户旅程
1. 发现：${storyData.userJourney.discovery.howToKnow}
2. 首次使用：${storyData.userJourney.firstUse.firstAction}
3. 日常使用：${storyData.userJourney.coreFlow.repeatedAction}
4. 长期价值：${storyData.userJourney.longTerm.whyContinue}

请帮我设计并实现这个项目。`;

    updateStoryData({ finalPrompt: prompt });
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-green-500" />
          <h2 className="text-3xl font-bold">第四步：故事思维</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400">用故事和旅程深入理解用户</p>
      </div>

      <Separator />

      <Tabs defaultValue="story" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="story">用户故事</TabsTrigger>
          <TabsTrigger value="persona">用户画像</TabsTrigger>
          <TabsTrigger value="journey">用户旅程</TabsTrigger>
        </TabsList>

        <TabsContent value="story" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">用户故事：四幕结构</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">用户名字（虚构）</label>
                <Input
                  placeholder="给你的目标用户起个名字，例如：张晓明"
                  value={storyData.userStory.userName}
                  onChange={(e) => updateUserStory({ userName: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  开端：用户的日常 <span className="text-slate-400">(1-2句话)</span>
                </label>
                <Textarea
                  placeholder="描述用户是谁，他的日常生活/工作是什么样的"
                  value={storyData.userStory.beginning}
                  onChange={(e) => updateUserStory({ beginning: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  冲突：用户的困境 <span className="text-slate-400">(2-3句话)</span>
                </label>
                <Textarea
                  placeholder="描述用户遇到了什么问题，为什么这让他困扰"
                  value={storyData.userStory.conflict}
                  onChange={(e) => updateUserStory({ conflict: e.target.value })}
                  className="min-h-[100px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  解决：用户发现你的产品 <span className="text-slate-400">(1-2句话)</span>
                </label>
                <Textarea
                  placeholder="描述用户如何使用你的产品，解决了什么问题"
                  value={storyData.userStory.resolution}
                  onChange={(e) => updateUserStory({ resolution: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  结局：用户获得的价值 <span className="text-slate-400">(1-2句话)</span>
                </label>
                <Textarea
                  placeholder="描述问题解决后，用户的生活/工作有什么改变，他有什么感受"
                  value={storyData.userStory.ending}
                  onChange={(e) => updateUserStory({ ending: e.target.value })}
                  className="min-h-[80px]"
                />
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="persona" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">用户画像：三维构建法</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-3 text-blue-600 dark:text-blue-400">第一维：表面属性</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm mb-2">姓名</label>
                    <Input
                      placeholder="例如：李明"
                      value={storyData.userPersona.name}
                      onChange={(e) => updateUserPersona({ name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">基本信息（年龄、职业、生活状态）</label>
                    <Textarea
                      placeholder="例如：28岁，互联网产品经理，北京独居"
                      value={storyData.userPersona.basicInfo}
                      onChange={(e) => updateUserPersona({ basicInfo: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">技术水平</label>
                    <Input
                      placeholder="例如：对数字产品很熟悉，日常使用各类效率工具"
                      value={storyData.userPersona.techLevel}
                      onChange={(e) => updateUserPersona({ techLevel: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">一句话描述</label>
                    <Input
                      placeholder="用一句话概括这个人"
                      value={storyData.userPersona.oneLiner}
                      onChange={(e) => updateUserPersona({ oneLiner: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3 text-purple-600 dark:text-purple-400">第二维：行为习惯</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm mb-2">典型场景（什么时候、在哪里、做什么）</label>
                    <Textarea
                      placeholder="例如：每天晚上睡前，在床上刷手机时"
                      value={storyData.userPersona.typicalScenario}
                      onChange={(e) => updateUserPersona({ typicalScenario: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">当前方案（他现在用什么方法解决问题）</label>
                    <Textarea
                      placeholder="例如：使用系统自带的备忘录"
                      value={storyData.userPersona.currentSolution}
                      onChange={(e) => updateUserPersona({ currentSolution: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">失败经历（他试过什么方法，为什么没用）</label>
                    <Textarea
                      placeholder="例如：试过Notion，但太复杂，最后放弃了"
                      value={storyData.userPersona.failureExperience}
                      onChange={(e) => updateUserPersona({ failureExperience: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3 text-orange-600 dark:text-orange-400">第三维：深层动机</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm mb-2">表面需求（他说他需要什么）</label>
                    <Textarea
                      placeholder="例如：需要一个简单的记录工具"
                      value={storyData.userPersona.surfaceNeed}
                      onChange={(e) => updateUserPersona({ surfaceNeed: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">真实恐惧（他害怕什么）</label>
                    <Textarea
                      placeholder="例如：害怕学习新工具浪费时间，最后又用不起来"
                      value={storyData.userPersona.deepFear}
                      onChange={(e) => updateUserPersona({ deepFear: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">深层渴望（他真正想要什么感受）</label>
                    <Textarea
                      placeholder="例如：希望感觉生活在掌控之中，有条不紊"
                      value={storyData.userPersona.deepDesire}
                      onChange={(e) => updateUserPersona({ deepDesire: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="journey" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">简化版用户旅程</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-3 text-blue-600 dark:text-blue-400">阶段1：发现</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm mb-2">用户如何知道这个产品/工具</label>
                    <Textarea
                      placeholder="例如：朋友推荐 / 搜索时偶然发现"
                      value={storyData.userJourney.discovery.howToKnow}
                      onChange={(e) => updateUserJourney('discovery', { howToKnow: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">用户的第一反应</label>
                    <Textarea
                      placeholder="例如：看起来挺简单的，可以试试"
                      value={storyData.userJourney.discovery.firstReaction}
                      onChange={(e) => updateUserJourney('discovery', { firstReaction: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">这个阶段的关键挑战</label>
                    <Textarea
                      placeholder="例如：如何让用户愿意尝试"
                      value={storyData.userJourney.discovery.keyChallenge}
                      onChange={(e) => updateUserJourney('discovery', { keyChallenge: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3 text-purple-600 dark:text-purple-400">阶段2：首次使用</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm mb-2">用户第一步会做什么</label>
                    <Textarea
                      placeholder="例如：添加第一条待办事项"
                      value={storyData.userJourney.firstUse.firstAction}
                      onChange={(e) => updateUserJourney('firstUse', { firstAction: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">可能遇到的困惑</label>
                    <Textarea
                      placeholder="例如：不知道这个按钮是干什么的"
                      value={storyData.userJourney.firstUse.possibleConfusion}
                      onChange={(e) => updateUserJourney('firstUse', { possibleConfusion: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">期望给用户什么感受</label>
                    <Textarea
                      placeholder="例如：上手很快，马上就能用起来"
                      value={storyData.userJourney.firstUse.expectedFeeling}
                      onChange={(e) => updateUserJourney('firstUse', { expectedFeeling: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3 text-green-600 dark:text-green-400">阶段3：核心流程（日常使用）</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm mb-2">用户最常重复的操作是什么</label>
                    <Textarea
                      placeholder="例如：添加任务 → 查看列表 → 标记完成"
                      value={storyData.userJourney.coreFlow.repeatedAction}
                      onChange={(e) => updateUserJourney('coreFlow', { repeatedAction: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">这个流程目前顺畅吗？（1-5分）</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={storyData.userJourney.coreFlow.smoothness}
                        onChange={(e) =>
                          updateUserJourney('coreFlow', { smoothness: parseInt(e.target.value) })
                        }
                        className="flex-1"
                      />
                      <Badge variant="outline" className="min-w-[40px] text-center">
                        {storyData.userJourney.coreFlow.smoothness}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm mb-2">如何让这个流程更好</label>
                    <Textarea
                      placeholder="例如：减少点击次数，支持键盘快捷键"
                      value={storyData.userJourney.coreFlow.improvement}
                      onChange={(e) => updateUserJourney('coreFlow', { improvement: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-3 text-orange-600 dark:text-orange-400">阶段4：长期价值</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm mb-2">用户为什么会持续使用</label>
                    <Textarea
                      placeholder="例如：已经形成习惯，数据越来越多，离不开了"
                      value={storyData.userJourney.longTerm.whyContinue}
                      onChange={(e) => updateUserJourney('longTerm', { whyContinue: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">什么会让用户推荐给别人</label>
                    <Textarea
                      placeholder="例如：确实帮我提高了效率，而且很简单"
                      value={storyData.userJourney.longTerm.whyRecommend}
                      onChange={(e) => updateUserJourney('longTerm', { whyRecommend: e.target.value })}
                      className="min-h-[60px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Generate Final Prompt */}
      <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20">
        <h3 className="text-lg font-semibold mb-3">故事化 Prompt（用于AI编程）</h3>
        <Button onClick={generateFinalPrompt} className="mb-4">
          生成最终Prompt
        </Button>
        {storyData.finalPrompt && (
          <Textarea
            value={storyData.finalPrompt}
            onChange={(e) => updateStoryData({ finalPrompt: e.target.value })}
            className="min-h-[200px] font-mono text-sm bg-white dark:bg-slate-900"
          />
        )}
      </Card>

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={() => setCurrentStep(3)}>
          ← 上一步
        </Button>
        <Button onClick={() => setCurrentStep(5)} size="lg">
          下一步 →
        </Button>
      </div>
    </div>
  );
}

