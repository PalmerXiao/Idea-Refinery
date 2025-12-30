'use client';

import { useStore } from '@/lib/store';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Lightbulb,
  AlertTriangle,
  Target,
  BookOpen,
  CheckCircle,
  Download,
  Sparkles,
  FileText,
} from 'lucide-react';

import { JTBDStep } from '@/components/steps/JTBDStep';
import { PreMortemStep } from '@/components/steps/PreMortemStep';
import { MVPStep } from '@/components/steps/MVPStep';
import { StoryStep } from '@/components/steps/StoryStep';
import { FinalCheckStep } from '@/components/steps/FinalCheckStep';
import { PRDStep } from '@/components/steps/PRDStep';
import { AIAssistant } from '@/components/AIAssistant';
import { MarkdownPreview } from '@/components/MarkdownPreview';
import { generateMarkdown } from '@/lib/markdown-generator';
import { Panel, Group, Separator as ResizeHandle } from 'react-resizable-panels';

const steps = [
  {
    id: 1,
    title: 'JTBD框架',
    icon: Lightbulb,
    description: '明确要解决的问题',
    color: 'text-blue-500',
  },
  {
    id: 2,
    title: 'Pre-mortem',
    icon: AlertTriangle,
    description: '预见失败并预防',
    color: 'text-orange-500',
  },
  {
    id: 3,
    title: 'MVP减法',
    icon: Target,
    description: '聚焦核心功能',
    color: 'text-purple-500',
  },
  {
    id: 4,
    title: '故事思维',
    icon: BookOpen,
    description: '理解用户旅程',
    color: 'text-green-500',
  },
  {
    id: 5,
    title: '灵魂三问',
    icon: CheckCircle,
    description: '最终自检',
    color: 'text-red-500',
  },
  {
    id: 6,
    title: 'PRD文档',
    icon: FileText,
    description: '生成产品需求文档',
    color: 'text-indigo-500',
  },
];

export default function Home() {
  const { currentStep, setCurrentStep, jtbdData, preMortemData, mvpData, storyData, finalCheckData, prdData } =
    useStore();
  const [rightPanelTab, setRightPanelTab] = useState<'ai' | 'preview'>('ai');

  const progress = (currentStep / steps.length) * 100;

  const handleExport = () => {
    const markdown = generateMarkdown(jtbdData, preMortemData, mvpData, storyData, finalCheckData, prdData);
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${finalCheckData.projectName || prdData.projectName || '项目设计文档'}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <JTBDStep />;
      case 2:
        return <PreMortemStep />;
      case 3:
        return <MVPStep />;
      case 4:
        return <StoryStep />;
      case 5:
        return <FinalCheckStep />;
      case 6:
        return <PRDStep />;
      default:
        return <JTBDStep />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Left Sidebar - Steps Navigation */}
      <div className="w-72 border-r bg-white dark:bg-slate-900 shadow-lg flex flex-col">
        <div className="p-6 flex-shrink-0">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-8 h-8 text-purple-500" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Idea Refinery
              </h1>
              <p className="text-xs text-slate-500">创意精炼厂</p>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">整体进度</span>
              <span className="text-sm text-slate-500">{currentStep}/6</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        <ScrollArea className="flex-1 px-6">
          <div className="space-y-2 pb-4">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;

              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg scale-105'
                      : isCompleted
                      ? 'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30'
                      : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 ${
                        isActive ? 'text-white' : isCompleted ? 'text-green-500' : step.color
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3
                          className={`font-semibold text-sm ${
                            isActive ? 'text-white' : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {step.title}
                        </h3>
                        {isCompleted && (
                          <Badge variant="secondary" className="bg-green-500 text-white text-xs">
                            ✓
                          </Badge>
                        )}
                      </div>
                      <p
                        className={`text-xs mt-1 ${
                          isActive ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollArea>

        <div className="p-4 border-t flex-shrink-0">
          <Button onClick={handleExport} className="w-full" variant="outline">
            <Download className="w-4 h-4 mr-2" />
            导出文档
          </Button>
        </div>
      </div>

      {/* Resizable Main Content and Right Panel */}
      <Group orientation="horizontal" className="flex-1">
        {/* Main Content Area */}
        <Panel defaultSize={60} minSize={30}>
          <div className="h-full overflow-hidden flex flex-col">
            <ScrollArea className="flex-1 h-full">
              <div className="p-8">
                <Card className="p-8 shadow-xl">{renderStepContent()}</Card>
              </div>
            </ScrollArea>
          </div>
        </Panel>

        {/* Resize Handle */}
        <ResizeHandle className="w-1 bg-slate-200 dark:bg-slate-700 hover:bg-purple-400 dark:hover:bg-purple-600 transition-colors cursor-col-resize" />

        {/* Right Panel - AI Assistant & Preview */}
        <Panel defaultSize={40} minSize={25}>
          <div className="h-full border-l bg-white dark:bg-slate-900 shadow-lg flex flex-col overflow-hidden">
            <Tabs 
              value={rightPanelTab} 
              onValueChange={(v) => setRightPanelTab(v as 'ai' | 'preview')}
              className="flex flex-col h-full"
            >
              <div className="border-b px-4 pt-4 flex-shrink-0">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="ai" className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    AI助手
                  </TabsTrigger>
                  <TabsTrigger value="preview" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    预览
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="ai" className="m-0 flex flex-col flex-1 overflow-hidden">
                <AIAssistant currentStep={currentStep} />
              </TabsContent>

              <TabsContent value="preview" className="m-0 flex flex-col flex-1 overflow-hidden">
                <MarkdownPreview />
              </TabsContent>
            </Tabs>
          </div>
        </Panel>
      </Group>
    </div>
  );
}
