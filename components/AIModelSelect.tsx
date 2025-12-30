'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from '@/components/ui/select';
import { providerPresets, AIProvider } from '@/lib/ai-config-store';
import { Badge } from '@/components/ui/badge';

interface AIModelSelectProps {
  provider: AIProvider;
  value: string;
  onChange: (value: string) => void;
}

// 模型分组配置（与 ai-config-store.ts 保持同步）
const modelGroups: Record<AIProvider, { [key: string]: string[] }> = {
  openai: {
    'GPT-4系列': ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-4'],
    'GPT-3.5系列': ['gpt-3.5-turbo'],
    'O1系列': ['o1-preview', 'o1-mini'],
  },
  '302ai': {
    // Claude系列（Anthropic官方完整列表）
    'Claude 4系列（最新）': [
      'claude-opus-4-5-20251101',
      'claude-sonnet-4-5-20250929',
      'claude-haiku-4-5-20251001',
      'claude-opus-4-1-20250805',
      'claude-opus-4-20250514',
      'claude-sonnet-4-20250514',
    ],
    'Claude 3.7系列': [
      'claude-3-7-sonnet-latest',
      'claude-3-7-sonnet-20250219',
      'claude-3-7-sonnet-20250219-thinking',
    ],
    'Claude 3.5系列': [
      'claude-3-5-sonnet-20241022',
      'claude-3-5-sonnet-20240620',
      'claude-3-5-haiku-20241022',
    ],
    'Claude 3系列': [
      'claude-3-opus-20240229',
      'claude-3-haiku-20240307',
    ],
    // Gemini系列（Google官方完整列表）
    'Gemini 3系列（最新）': [
      'gemini-3-pro-preview',
      'gemini-3-flash-preview',
    ],
    'Gemini 2.5系列': [
      'gemini-2.5-pro',
      'gemini-2.5-flash',
      'gemini-2.5-pro-preview-06-05',
      'gemini-2.5-pro-preview-06-05-thinking',
      'gemini-2.5-flash-preview-05-20',
      'gemini-2.5-flash-preview-05-20-nothink',
      'gemini-2.5-pro-preview-05-06',
      'gemini-2.5-pro-preview-05-06-thinking',
    ],
    'Gemini 2.0系列': [
      'gemini-2.0-flash',
      'gemini-2.0-flash-exp',
      'gemini-2.0-flash-thinking-exp-1219',
      'gemini-2.0-flash-lite-preview-02-05',
    ],
    // GPT系列（OpenAI官方完整列表）
    'GPT-5系列（最新）': [
      'gpt-5.2',
      'gpt-5.2-chat-latest',
      'gpt-5.1-thinking-plus',
      'gpt-5.1-plus',
      'gpt-5.1',
      'gpt-5-pro',
      'gpt-5',
      'gpt-5-mini',
      'gpt-5-nano',
      'gpt-5-codex',
      'gpt-5-codex-high',
    ],
    'GPT-4系列': [
      'gpt-4.1',
      'gpt-4.1-mini',
      'gpt-4.1-nano',
      'gpt-4o-plus',
      'gpt-4o',
      'gpt-4o-2024-11-20',
      'gpt-4o-search-preview',
      'gpt-4-plus',
      'gpt-4',
      'gpt-4-turbo',
      'gpt-3.5-turbo-0125',
    ],
    'O系列推理模型': [
      'o4-mini',
      'o4-mini-2025-04-16',
      'o3',
      'o3-mini',
      'o3-mini-2025-01-31',
      'o1-plus',
      'o1-preview',
      'o1-mini',
    ],
    // 其他模型系列
    'DeepSeek': ['deepseek-chat', 'deepseek-coder', 'deepseek-reasoner', 'deepseek-r1', 'deepseek-r1-distill-qwen-32b', 'deepseek-r1-distill-llama-70b'],
    'Qwen（通义千问）': ['qwen-max', 'qwen-plus', 'qwen-turbo', 'qwen-long', 'qwen2.5-72b-instruct', 'qwen2.5-32b-instruct', 'qwq-32b-preview'],
    'GLM（智谱）': ['glm-4-plus', 'glm-4-0520', 'glm-4', 'glm-4-air', 'glm-4-flash', 'glm-4v-plus', 'glm-4v'],
    'Moonshot Kimi': ['moonshot-v1-8k', 'moonshot-v1-32k', 'moonshot-v1-128k'],
    '豆包': ['doubao-pro-4k', 'doubao-pro-32k', 'doubao-pro-128k', 'doubao-lite-4k', 'doubao-lite-32k', 'doubao-lite-128k'],
    '百川': ['baichuan2-turbo', 'baichuan2-turbo-192k', 'baichuan3-turbo', 'baichuan3-turbo-128k'],
    '零一万物 Yi': ['yi-lightning', 'yi-large', 'yi-large-turbo', 'yi-medium', 'yi-spark'],
    '阶跃星辰 Step': ['step-1-8k', 'step-1-32k', 'step-1-128k', 'step-1-256k', 'step-2-16k'],
    'Llama': ['llama-3.3-70b-instruct', 'llama-3.2-90b-vision-instruct', 'llama-3.1-405b-instruct', 'llama-3.1-70b-instruct', 'llama-3.1-8b-instruct'],
    'Mistral': ['mistral-large-2407', 'mistral-medium', 'mistral-small', 'mixtral-8x7b-instruct', 'mixtral-8x22b-instruct'],
    '其他': ['hunyuan-pro', 'hunyuan-turbo', 'sensechat-5', 'ernie-4.0-8k', 'ernie-3.5-8k', 'command-r-plus', 'command-r'],
  },
  siliconflow: {
    'Moonshot Kimi（月之暗面）': [
      'Pro/moonshotai/Kimi-K2-Thinking',
      'moonshotai/Kimi-K2-Thinking',
      'moonshotai/Kimi-K2-Instruct-0905',
    ],
    'DeepSeek（推荐）': [
      'deepseek-ai/DeepSeek-V3.2-Exp',
      'Pro/deepseek-ai/DeepSeek-V3.2-Exp',
      'Pro/deepseek-ai/DeepSeek-V3.1-Terminus',
      'deepseek-ai/DeepSeek-V3.1-Terminus',
      'Pro/deepseek-ai/DeepSeek-R1',
      'deepseek-ai/DeepSeek-R1',
      'Pro/deepseek-ai/DeepSeek-V3',
      'deepseek-ai/DeepSeek-V3',
      'deepseek-ai/DeepSeek-R1-0528-Qwen3-8B',
      'deepseek-ai/DeepSeek-R1-Distill-Qwen-32B',
      'deepseek-ai/DeepSeek-R1-Distill-Qwen-14B',
      'deepseek-ai/DeepSeek-R1-Distill-Qwen-7B',
      'Pro/deepseek-ai/DeepSeek-R1-Distill-Qwen-7B',
      'deepseek-ai/DeepSeek-V2.5',
    ],
    'Qwen3 通义千问（最新）': [
      'Qwen/Qwen3-Next-80B-A3B-Instruct',
      'Qwen/Qwen3-Next-80B-A3B-Thinking',
      'Qwen/Qwen3-Coder-30B-A3B-Instruct',
      'Qwen/Qwen3-Coder-480B-A35B-Instruct',
      'Qwen/Qwen3-30B-A3B-Thinking-2507',
      'Qwen/Qwen3-30B-A3B-Instruct-2507',
      'Qwen/Qwen3-235B-A22B-Thinking-2507',
      'Qwen/Qwen3-235B-A22B-Instruct-2507',
      'Qwen/Qwen3-30B-A3B',
      'Qwen/Qwen3-32B',
      'Qwen/Qwen3-14B',
      'Qwen/Qwen3-8B',
      'Qwen/Qwen3-235B-A22B',
    ],
    'Qwen2.5 通义千问': [
      'Qwen/Qwen2.5-72B-Instruct-128K',
      'Qwen/Qwen2.5-72B-Instruct',
      'Qwen/Qwen2.5-32B-Instruct',
      'Qwen/Qwen2.5-14B-Instruct',
      'Qwen/Qwen2.5-7B-Instruct',
      'Qwen/Qwen2.5-Coder-32B-Instruct',
      'Qwen/Qwen2.5-Coder-7B-Instruct',
      'Pro/Qwen/Qwen2.5-7B-Instruct',
      'Qwen/Qwen2-7B-Instruct',
      'Pro/Qwen/Qwen2-7B-Instruct',
    ],
    'QwQ 推理模型': [
      'Qwen/QwQ-32B',
    ],
    'GLM 智谱（清华）': [
      'zai-org/GLM-4.6',
      'zai-org/GLM-4.5-Air',
      'zai-org/GLM-4.5',
      'THUDM/GLM-Z1-32B-0414',
      'THUDM/GLM-4-32B-0414',
      'THUDM/GLM-Z1-Rumination-32B-0414',
      'THUDM/GLM-4-9B-0414',
      'THUDM/glm-4-9b-chat',
      'Pro/THUDM/glm-4-9b-chat',
    ],
    'MiniMax': [
      'MiniMaxAI/MiniMax-M2',
      'MiniMaxAI/MiniMax-M1-80k',
    ],
    'InclusionAI 灵系列': [
      'inclusionAI/Ling-1T',
      'inclusionAI/Ring-flash-2.0',
      'inclusionAI/Ling-flash-2.0',
      'inclusionAI/Ling-mini-2.0',
    ],
    '其他优秀模型': [
      'Kwaipilot/KAT-Dev',
      'ByteDance-Seed/Seed-OSS-36B-Instruct',
      'stepfun-ai/step3',
      'baidu/ERNIE-4.5-300B-A47B',
      'ascend-tribe/pangu-pro-moe',
      'tencent/Hunyuan-A13B-Instruct',
      'Tongyi-Zhiwen/QwenLong-L1-32B',
      'internlm/internlm2_5-7b-chat',
    ],
  },
  deepseek: {
    '全部': ['deepseek-chat', 'deepseek-reasoner', 'deepseek-coder'],
  },
  zhipu: {
    'GLM-4系列': ['glm-4-plus', 'glm-4-0520', 'glm-4', 'glm-4-air', 'glm-4-airx', 'glm-4-flash'],
    'GLM-3系列': ['glm-3-turbo'],
  },
  custom: {},
};

// 模型推荐标签
const recommendedModels: Record<string, string> = {
  // ===== 硅基流动推荐 =====
  'Pro/moonshotai/Kimi-K2-Thinking': '🔥最新',
  'moonshotai/Kimi-K2-Thinking': '最新',
  'deepseek-ai/DeepSeek-V3.2-Exp': '🔥最新',
  'Pro/deepseek-ai/DeepSeek-V3.2-Exp': 'Pro版',
  'deepseek-ai/DeepSeek-R1': '推理',
  'Pro/deepseek-ai/DeepSeek-R1': 'Pro推理',
  'deepseek-ai/DeepSeek-V3': '推荐',
  'deepseek-ai/DeepSeek-V2.5': '稳定',
  'Qwen/Qwen3-235B-A22B-Thinking-2507': '🔥超大',
  'Qwen/Qwen3-235B-A22B-Instruct-2507': '超大',
  'Qwen/Qwen3-Next-80B-A3B-Thinking': '推理',
  'Qwen/Qwen2.5-72B-Instruct': '推荐',
  'Qwen/Qwen2.5-72B-Instruct-128K': '长上下文',
  'Qwen/QwQ-32B': '推理',
  'zai-org/GLM-4.6': '🔥最新',
  'zai-org/GLM-4.5': '推荐',
  'Pro/THUDM/glm-4-9b-chat': 'Pro版',
  'MiniMaxAI/MiniMax-M2': '最新',
  'inclusionAI/Ling-1T': '万亿参数',
  // ===== 302.AI Claude推荐 =====
  'claude-opus-4-5-20251101': '🔥最强',
  'claude-sonnet-4-5-20250929': '🔥最新',
  'claude-haiku-4-5-20251001': '最新快速',
  'claude-3-7-sonnet-latest': '推荐',
  'claude-3-7-sonnet-20250219-thinking': '推理',
  'claude-3-5-sonnet-20241022': '稳定',
  // ===== 302.AI Gemini推荐 =====
  'gemini-3-pro-preview': '🔥最新',
  'gemini-3-flash-preview': '🔥快速',
  'gemini-2.5-pro': '推荐',
  'gemini-2.5-flash': '快速',
  'gemini-2.5-pro-preview-06-05-thinking': '推理',
  'gemini-2.0-flash-thinking-exp-1219': '推理',
  // ===== 302.AI GPT推荐 =====
  'gpt-5.2': '🔥最新',
  'gpt-5.1-thinking-plus': '🔥推理',
  'gpt-5-pro': '专业版',
  'gpt-5': '推荐',
  'gpt-5-codex-high': '代码',
  'gpt-4.1': '稳定',
  'gpt-4o': '推荐',
  'gpt-4o-search-preview': '搜索',
  // ===== 302.AI O系列推荐 =====
  'o4-mini': '🔥最新',
  'o3': '推理',
  'o3-mini': '推荐',
  'o1-plus': '增强',
  // ===== 其他推荐 =====
  'deepseek-chat': '推荐',
  'deepseek-r1': '推理',
  'glm-4-plus': '推荐',
  'step-1-256k': '超长上下文',
  'yi-lightning': '推荐',
  'qwen-max': '推荐',
  'baichuan2-turbo-192k': '超长上下文',
};

export function AIModelSelect({ provider, value, onChange }: AIModelSelectProps) {
  const groups = modelGroups[provider] || {};
  const hasGroups = Object.keys(groups).length > 0;

  if (!hasGroups) {
    // 如果没有分组，显示简单的下拉菜单
    const models = providerPresets[provider]?.models || [];
    return (
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder="选择模型" />
        </SelectTrigger>
        <SelectContent>
          {models.map((model) => (
            <SelectItem key={model} value={model}>
              <div className="flex items-center gap-2">
                {model}
                {recommendedModels[model] && (
                  <Badge variant="secondary" className="text-xs">
                    {recommendedModels[model]}
                  </Badge>
                )}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  // 有分组的情况
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder="选择模型" />
      </SelectTrigger>
      <SelectContent className="max-h-[400px]">
        {Object.entries(groups).map(([groupName, models]) => (
          <SelectGroup key={groupName}>
            <SelectLabel className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {groupName}
            </SelectLabel>
            {models.map((model) => (
              <SelectItem key={model} value={model}>
                <div className="flex items-center gap-2">
                  <span className="text-sm">{model.split('/').pop()}</span>
                  {recommendedModels[model] && (
                    <Badge variant="secondary" className="text-xs">
                      {recommendedModels[model]}
                    </Badge>
                  )}
                </div>
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

