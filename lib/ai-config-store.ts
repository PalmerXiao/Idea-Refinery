import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type AIProvider = 'openai' | '302ai' | 'siliconflow' | 'deepseek' | 'zhipu' | 'custom';

export interface AIConfig {
  provider: AIProvider;
  apiKey: string;
  baseURL: string;
  model: string;
  enabled: boolean;
}

interface AIConfigState {
  config: AIConfig;
  updateConfig: (updates: Partial<AIConfig>) => void;
  resetConfig: () => void;
}

const defaultConfig: AIConfig = {
  provider: 'openai',
  apiKey: '',
  baseURL: '',
  model: 'gpt-4-turbo',
  enabled: false,
};

// API提供商预设配置
export const providerPresets: Record<AIProvider, { baseURL: string; models: string[]; name: string }> = {
  openai: {
    name: 'OpenAI',
    baseURL: 'https://api.openai.com/v1',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-4', 'gpt-3.5-turbo', 'o1-preview', 'o1-mini'],
  },
  '302ai': {
    name: '302.AI',
    baseURL: 'https://api.302.ai/v1',
    models: [
      // ===== Claude系列（Anthropic官方完整列表）=====
      // Claude 4系列（最新）
      'claude-opus-4-5-20251101',
      'claude-sonnet-4-5-20250929',
      'claude-haiku-4-5-20251001',
      'claude-opus-4-1-20250805',
      'claude-opus-4-20250514',
      'claude-sonnet-4-20250514',
      // Claude 3.7系列
      'claude-3-7-sonnet-latest',
      'claude-3-7-sonnet-20250219',
      'claude-3-7-sonnet-20250219-thinking',
      // Claude 3.5系列
      'claude-3-5-sonnet-20241022',
      'claude-3-5-sonnet-20240620',
      'claude-3-5-haiku-20241022',
      // Claude 3系列
      'claude-3-opus-20240229',
      'claude-3-haiku-20240307',
      // ===== Google Gemini系列（官方完整列表）=====
      // Gemini 3系列（最新）
      'gemini-3-pro-preview',
      'gemini-3-flash-preview',
      // Gemini 2.5系列
      'gemini-2.5-pro',
      'gemini-2.5-flash',
      'gemini-2.5-pro-preview-06-05',
      'gemini-2.5-pro-preview-06-05-thinking',
      'gemini-2.5-flash-preview-05-20',
      'gemini-2.5-flash-preview-05-20-nothink',
      'gemini-2.5-pro-preview-05-06',
      'gemini-2.5-pro-preview-05-06-thinking',
      'gemini-2.5-flash-preview-04-17',
      'gemini-2.5-pro-preview-03-25',
      'gemini-2.5-pro-exp-03-25',
      'gemini-2.5-flash-lite-preview-06-17',
      // Gemini 2.0系列
      'gemini-2.0-flash',
      'gemini-2.0-flash-exp',
      'gemini-2.0-flash-thinking-exp-1219',
      'gemini-2.0-flash-lite-preview-02-05',
      // Gemini实验版本
      'gemini-exp-1206',
      'gemini-exp-1121',
      'gemini-exp-1114',
      // ===== OpenAI GPT系列（官方完整列表）=====
      // GPT-5系列（最新）
      'gpt-5.2',
      'gpt-5.2-chat-latest',
      'gpt-5.1-thinking-plus',
      'gpt-5.1-plus',
      'gpt-5.1-chat-latest',
      'gpt-5.1',
      'gpt-5-pro',
      'gpt-5-pro-2025-10-06',
      'gpt-5',
      'gpt-5-mini',
      'gpt-5-nano',
      'gpt-5-chat-latest',
      'gpt-5-codex',
      'gpt-5-codex-low',
      'gpt-5-codex-medium',
      'gpt-5-codex-high',
      // GPT-4.1系列
      'gpt-4.1',
      'gpt-4.1-mini',
      'gpt-4.1-nano',
      // O系列推理模型
      'o4-mini',
      'o4-mini-2025-04-16',
      'o3',
      'o3-mini',
      'o3-mini-2025-01-31',
      'o1-plus',
      'o1-preview',
      'o1-mini',
      // GPT-4o系列
      'gpt-4o-search-preview',
      'gpt-4o-mini-search-preview',
      'gpt-4o-plus',
      'gpt-4o',
      'gpt-4o-2024-11-20',
      'gpt-4o-2024-08-06',
      'gpt-4o-2024-05-13',
      'gpt-4o-mini-2024-07-18',
      'chatgpt-4o-latest',
      'gpt-4o-image-generation',
      // GPT-4系列
      'gpt-4-plus',
      'gpt-4',
      'gpt-4-turbo',
      // GPT-3.5系列
      'gpt-3.5-turbo-0125',
      // ===== DeepSeek系列 =====
      'deepseek-chat',
      'deepseek-coder',
      'deepseek-reasoner',
      'deepseek-r1',
      'deepseek-r1-distill-qwen-32b',
      'deepseek-r1-distill-qwen-14b',
      'deepseek-r1-distill-qwen-7b',
      'deepseek-r1-distill-llama-70b',
      // ===== Qwen系列（通义千问）=====
      'qwen-plus',
      'qwen-turbo',
      'qwen-max',
      'qwen-long',
      'qwen-vl-max',
      'qwen2.5-72b-instruct',
      'qwen2.5-32b-instruct',
      'qwen2.5-14b-instruct',
      'qwen2.5-7b-instruct',
      'qwen2.5-coder-32b-instruct',
      'qwq-32b-preview',
      // ===== GLM系列（智谱AI）=====
      'glm-4-plus',
      'glm-4-0520',
      'glm-4',
      'glm-4-air',
      'glm-4-airx',
      'glm-4-flash',
      'glm-3-turbo',
      'glm-4v-plus',
      'glm-4v',
      // ===== Moonshot Kimi系列 =====
      'moonshot-v1-8k',
      'moonshot-v1-32k',
      'moonshot-v1-128k',
      // ===== 豆包系列 =====
      'doubao-pro-4k',
      'doubao-pro-32k',
      'doubao-pro-128k',
      'doubao-lite-4k',
      'doubao-lite-32k',
      'doubao-lite-128k',
      // ===== 百川系列 =====
      'baichuan2-turbo',
      'baichuan2-turbo-192k',
      'baichuan3-turbo',
      'baichuan3-turbo-128k',
      // ===== MiniMax系列 =====
      'abab6.5s-chat',
      'abab6.5-chat',
      'abab5.5s-chat',
      'abab5.5-chat',
      // ===== 零一万物系列 =====
      'yi-lightning',
      'yi-large',
      'yi-large-turbo',
      'yi-medium',
      'yi-spark',
      // ===== Llama系列 =====
      'llama-3.3-70b-instruct',
      'llama-3.2-90b-vision-instruct',
      'llama-3.2-11b-vision-instruct',
      'llama-3.2-3b-instruct',
      'llama-3.2-1b-instruct',
      'llama-3.1-405b-instruct',
      'llama-3.1-70b-instruct',
      'llama-3.1-8b-instruct',
      // ===== Mistral系列 =====
      'mistral-large-2407',
      'mistral-medium',
      'mistral-small',
      'mixtral-8x7b-instruct',
      'mixtral-8x22b-instruct',
      'pixtral-12b',
      // ===== 阶跃星辰系列 =====
      'step-1-8k',
      'step-1-32k',
      'step-1-128k',
      'step-1-256k',
      'step-1v-8k',
      'step-2-16k',
      // ===== 讯飞星火系列 =====
      'spark-lite',
      'spark-pro',
      'spark-max',
      'spark-4-ultra',
      // ===== 百度文心系列 =====
      'ernie-4.0-8k',
      'ernie-4.0-turbo-8k',
      'ernie-3.5-8k',
      'ernie-3.5-128k',
      'ernie-lite-8k',
      'ernie-speed-8k',
      'ernie-speed-128k',
      'ernie-tiny-8k',
      // ===== 腾讯混元系列 =====
      'hunyuan-pro',
      'hunyuan-standard',
      'hunyuan-lite',
      'hunyuan-turbo',
      // ===== 商汤日日新系列 =====
      'sensechat-5',
      'sensechat-turbo',
      // ===== Cohere系列 =====
      'command-r-plus',
      'command-r',
      'command-light',
      // ===== AI21系列 =====
      'jamba-1.5-large',
      'jamba-1.5-mini',
    ],
  },
  siliconflow: {
    name: '硅基流动',
    baseURL: 'https://api.siliconflow.cn/v1',
    models: [
      // ===== 官方完整模型列表（按API文档顺序）=====
      // Moonshot Kimi系列
      'Pro/moonshotai/Kimi-K2-Thinking',
      'moonshotai/Kimi-K2-Thinking',
      'moonshotai/Kimi-K2-Instruct-0905',
      // Kwaipilot系列
      'Kwaipilot/KAT-Dev',
      // MiniMax系列
      'MiniMaxAI/MiniMax-M2',
      'MiniMaxAI/MiniMax-M1-80k',
      // DeepSeek系列
      'deepseek-ai/DeepSeek-V3.2-Exp',
      'Pro/deepseek-ai/DeepSeek-V3.2-Exp',
      'Pro/deepseek-ai/DeepSeek-V3.1-Terminus',
      'deepseek-ai/DeepSeek-V3.1-Terminus',
      'Pro/deepseek-ai/DeepSeek-R1',
      'Pro/deepseek-ai/DeepSeek-V3',
      'deepseek-ai/DeepSeek-R1',
      'deepseek-ai/DeepSeek-V3',
      'deepseek-ai/DeepSeek-R1-0528-Qwen3-8B',
      'deepseek-ai/DeepSeek-R1-Distill-Qwen-32B',
      'deepseek-ai/DeepSeek-R1-Distill-Qwen-14B',
      'deepseek-ai/DeepSeek-R1-Distill-Qwen-7B',
      'Pro/deepseek-ai/DeepSeek-R1-Distill-Qwen-7B',
      'deepseek-ai/DeepSeek-V2.5',
      // InclusionAI系列
      'inclusionAI/Ling-1T',
      'inclusionAI/Ring-flash-2.0',
      'inclusionAI/Ling-flash-2.0',
      'inclusionAI/Ling-mini-2.0',
      // GLM系列（智谱）
      'zai-org/GLM-4.6',
      'zai-org/GLM-4.5-Air',
      'zai-org/GLM-4.5',
      'THUDM/GLM-Z1-32B-0414',
      'THUDM/GLM-4-32B-0414',
      'THUDM/GLM-Z1-Rumination-32B-0414',
      'THUDM/GLM-4-9B-0414',
      'THUDM/glm-4-9b-chat',
      'Pro/THUDM/glm-4-9b-chat',
      // Qwen3系列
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
      // QwQ系列
      'Qwen/QwQ-32B',
      // Qwen2.5系列
      'Qwen/Qwen2.5-72B-Instruct-128K',
      'Qwen/Qwen2.5-72B-Instruct',
      'Qwen/Qwen2.5-32B-Instruct',
      'Qwen/Qwen2.5-14B-Instruct',
      'Qwen/Qwen2.5-7B-Instruct',
      'Qwen/Qwen2.5-Coder-32B-Instruct',
      'Qwen/Qwen2.5-Coder-7B-Instruct',
      'Pro/Qwen/Qwen2.5-7B-Instruct',
      // Qwen2系列
      'Qwen/Qwen2-7B-Instruct',
      'Pro/Qwen/Qwen2-7B-Instruct',
      // ByteDance Seed系列
      'ByteDance-Seed/Seed-OSS-36B-Instruct',
      // StepFun系列
      'stepfun-ai/step3',
      // Baidu ERNIE系列
      'baidu/ERNIE-4.5-300B-A47B',
      // Ascend Pangu系列
      'ascend-tribe/pangu-pro-moe',
      // Tencent Hunyuan系列
      'tencent/Hunyuan-A13B-Instruct',
      // Tongyi Zhiwen系列
      'Tongyi-Zhiwen/QwenLong-L1-32B',
      // InternLM系列
      'internlm/internlm2_5-7b-chat',
    ],
  },
  deepseek: {
    name: 'DeepSeek',
    baseURL: 'https://api.deepseek.com/v1',
    models: ['deepseek-chat', 'deepseek-coder', 'deepseek-reasoner'],
  },
  zhipu: {
    name: '智谱AI',
    baseURL: 'https://open.bigmodel.cn/api/paas/v4',
    models: ['glm-4-plus', 'glm-4-0520', 'glm-4', 'glm-4-air', 'glm-4-airx', 'glm-4-flash', 'glm-3-turbo'],
  },
  custom: {
    name: '自定义',
    baseURL: '',
    models: [],
  },
};

export const useAIConfigStore = create<AIConfigState>()(
  persist(
    (set) => ({
      config: defaultConfig,

      updateConfig: (updates) =>
        set((state) => ({
          config: { ...state.config, ...updates },
        })),

      resetConfig: () =>
        set({
          config: defaultConfig,
        }),
    }),
    {
      name: 'idea-refinery-ai-config',
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') {
          return localStorage;
        }
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
    }
  )
);

