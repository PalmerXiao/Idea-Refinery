'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { useAIConfigStore } from '@/lib/ai-config-store';
import { AIConfigDialog } from '@/components/AIConfigDialog';

interface AIAssistantProps {
  currentStep: number;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const stepPrompts: { [key: number]: string } = {
  1: `你是一位产品思维专家。当前用户正在使用JTBD（Jobs To Be Done）框架定义产品。

我可以帮助你：
1. 检查用户定义是否具体
2. 情境是否明确  
3. 任务描述是否清晰
4. 是否包含情感层面的需求
5. 替代方案的痛点是否真实

请分享你的想法，我会用苏格拉底式提问引导你深入思考。`,
  
  2: `你是一位风险分析专家。当前用户正在进行Pre-mortem（失败前检）分析。

我可以帮助你：
1. 想象项目失败的具体场景
2. 列举可能的失败原因
3. 评估失败原因的可能性和严重性
4. 提出针对性的预防措施

用批判性思维挑战你的假设，帮助你看到盲点。`,

  3: `你是一位MVP（最小可行产品）设计专家。当前用户正在使用减法思维定义核心功能。

我可以帮助你：
1. 评估核心假设是否清晰聚焦
2. 判断哪些功能真正是P0
3. 提醒你如果P0功能超过5个
4. 建议哪些功能应该放到"不做清单"

用减法思维帮助你做减法，而不是加法。`,

  4: `你是一位用户体验故事设计师。当前用户正在构建用户故事和旅程。

我可以帮助你：
1. 让用户画像更加立体
2. 让用户故事更有画面感
3. 识别用户旅程中的关键时刻
4. 生成适合AI编程工具的Prompt

用同理心帮助你真正理解目标用户。`,

  5: `你是一位产品检验官。当前用户正在进行最终的"灵魂三问"自检。

我可以帮助你：
1. 检查用户定义是否足够具体
2. 评估痛点强度
3. 分析产品差异化
4. 判断项目是否已经准备好开始开发

如果发现问题，我会直接指出并给出改进建议。`,

  6: `你是一位PRD文档专家。当前用户正在编写产品需求文档（PRD）。

我可以帮助你：
1. 检查PRD是否完整、清晰
2. 验证AI编程工具能否准确理解你的需求
3. 识别可能的歧义或遗漏
4. 提供PRD优化建议
5. 帮助你用AI编程工具能理解的方式描述需求

请分享你的PRD内容，我会帮你检查并优化。`,
};

export function AIAssistant({ currentStep }: AIAssistantProps) {
  const { config } = useAIConfigStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      role: 'assistant',
      content: stepPrompts[currentStep] || '我是你的AI产品助手，有什么可以帮你的吗？',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Update initial message when step changes
    setMessages([
      {
        id: `step-${currentStep}`,
        role: 'assistant',
        content: stepPrompts[currentStep] || '我是你的AI产品助手，有什么可以帮你的吗？',
      },
    ]);
  }, [currentStep]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    // 检查AI是否已配置
    if (!config.enabled || !config.apiKey) {
      alert('请先配置 AI 助手！点击右上角的"AI 配置"按钮进行设置。');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // 创建 AbortController
    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          config: {
            provider: config.provider,
            apiKey: config.apiKey,
            baseURL: config.baseURL,
            model: config.model,
          },
          systemPrompt: stepPrompts[currentStep],
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      let aiMessageContent = '';
      const aiMessageId = (Date.now() + 1).toString();

      // 添加一个空的AI消息作为占位符
      setMessages((prev) => [
        ...prev,
        {
          id: aiMessageId,
          role: 'assistant',
          content: '',
        },
      ]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content || '';
              if (content) {
                aiMessageContent += content;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === aiMessageId ? { ...m, content: aiMessageContent } : m
                  )
                );
              }
            } catch (e) {
              // 忽略解析错误
            }
          }
        }
      }
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('请求已取消');
      } else {
        console.error('AI 请求失败:', error);
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `抱歉，AI 助手遇到了问题：${error.message}。请检查您的 API 配置或稍后重试。`,
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <h3 className="font-semibold">AI产品助手</h3>
          </div>
          <AIConfigDialog />
        </div>
        <p className="text-xs text-slate-500">
          {currentStep === 1 && 'JTBD质检员'}
          {currentStep === 2 && '悲观主义者'}
          {currentStep === 3 && '砍刀手'}
          {currentStep === 4 && '故事讲述者'}
          {currentStep === 5 && '终极架构师'}
          {currentStep === 6 && 'PRD文档专家'}
        </p>
        {!config.enabled && (
          <div className="mt-2 p-2 bg-amber-50 dark:bg-amber-900/20 rounded text-xs text-amber-800 dark:text-amber-200">
            ⚠️ AI 助手未启用，请点击"AI 配置"按钮进行设置
          </div>
        )}
      </div>

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-purple-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.content === '' && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-3">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t flex-shrink-0">
        <div className="flex gap-2">
          <Textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={
              config.enabled
                ? '向AI助手提问或分享你的想法...'
                : '请先配置 AI 助手...'
            }
            className="min-h-[80px] max-h-[300px] resize-y"
            disabled={!config.enabled || isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          {isLoading ? (
            <Button type="button" size="icon" variant="destructive" onClick={handleStop}>
              <Loader2 className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              disabled={!config.enabled || !inputValue.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          )}
        </div>
        <p className="text-xs text-slate-500 mt-2">
          按 Enter 发送，Shift + Enter 换行
          {config.enabled && ` · 使用 ${config.provider.toUpperCase()} 模型`}
        </p>
      </form>
    </div>
  );
}
