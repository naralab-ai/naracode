import type { Language } from '../utils/i18n.js';

export interface ProviderPreset {
  id: string;
  label: Record<Language, string>;
  baseUrl: string;
  apiKeyEnv: string;
  description: Record<Language, string>;
}

export const PROVIDER_PRESETS: ProviderPreset[] = [
  {
    id: 'openai',
    label: { th: 'OpenAI', 'zh-CN': 'OpenAI', ja: 'OpenAI', en: 'OpenAI' },
    baseUrl: 'https://api.openai.com/v1',
    apiKeyEnv: 'OPENAI_API_KEY',
    description: {
      th: 'GPT-4o, o3, o4-mini ฯลฯ',
      'zh-CN': 'GPT-4o, o3, o4-mini 等',
      ja: 'GPT-4o, o3, o4-mini など',
      en: 'GPT-4o, o3, o4-mini, etc.',
    },
  },
  {
    id: 'anthropic',
    label: { th: 'Anthropic', 'zh-CN': 'Anthropic', ja: 'Anthropic', en: 'Anthropic' },
    baseUrl: 'https://api.anthropic.com',
    apiKeyEnv: 'ANTHROPIC_API_KEY',
    description: {
      th: 'Claude Sonnet 4, Haiku, Opus ฯลฯ',
      'zh-CN': 'Claude Sonnet 4, Haiku, Opus 等',
      ja: 'Claude Sonnet 4, Haiku, Opus など',
      en: 'Claude Sonnet 4, Haiku, Opus, etc.',
    },
  },
  {
    id: 'deepseek',
    label: { th: 'DeepSeek', 'zh-CN': 'DeepSeek', ja: 'DeepSeek', en: 'DeepSeek' },
    baseUrl: 'https://api.deepseek.com/v1',
    apiKeyEnv: 'DEEPSEEK_API_KEY',
    description: {
      th: 'DeepSeek V3, R1 — ราคาถูก, ประสิทธิภาพสูง',
      'zh-CN': 'DeepSeek V3, R1 — 性价比高',
      ja: 'DeepSeek V3, R1 — コスパ良好',
      en: 'DeepSeek V3, R1 — cost-effective, high perf',
    },
  },
  {
    id: 'google',
    label: { th: 'Google Gemini', 'zh-CN': 'Google Gemini', ja: 'Google Gemini', en: 'Google Gemini' },
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    apiKeyEnv: 'GEMINI_API_KEY',
    description: {
      th: 'Gemini 2.5 Pro, Flash ฯลฯ',
      'zh-CN': 'Gemini 2.5 Pro, Flash 等',
      ja: 'Gemini 2.5 Pro, Flash など',
      en: 'Gemini 2.5 Pro, Flash, etc.',
    },
  },
  {
    id: 'qwen',
    label: { th: 'Qwen (Alibaba)', 'zh-CN': '通义千问', ja: '通義千問', en: 'Qwen (Alibaba)' },
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    apiKeyEnv: 'QWEN_API_KEY',
    description: {
      th: 'Qwen Max, Plus, Turbo',
      'zh-CN': 'Qwen Max, Plus, Turbo',
      ja: 'Qwen Max, Plus, Turbo',
      en: 'Qwen Max, Plus, Turbo',
    },
  },
  {
    id: 'glm',
    label: { th: 'GLM (Zhipu)', 'zh-CN': '智谱 GLM', ja: '智譜 GLM', en: 'GLM (Zhipu)' },
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    apiKeyEnv: 'GLM_API_KEY',
    description: {
      th: 'GLM-4 Plus, Flash ฯลฯ',
      'zh-CN': 'GLM-4 Plus, Flash 等',
      ja: 'GLM-4 Plus, Flash など',
      en: 'GLM-4 Plus, Flash, etc.',
    },
  },
  {
    id: 'mimo',
    label: { th: 'MiMo (Xiaomi)', 'zh-CN': 'MiMo (小米)', ja: 'MiMo (Xiaomi)', en: 'MiMo (Xiaomi)' },
    baseUrl: 'https://api.xiaomimimo.com/v1',
    apiKeyEnv: 'MIMO_API_KEY',
    description: {
      th: 'MiMo V2.5, V2.5 Pro',
      'zh-CN': 'MiMo V2.5, V2.5 Pro',
      ja: 'MiMo V2.5, V2.5 Pro',
      en: 'MiMo V2.5, V2.5 Pro',
    },
  },
  {
    id: 'typhoon',
    label: { th: '🇹🇭 Typhoon (SCB 10X)', 'zh-CN': '🇹🇭 Typhoon (SCB 10X)', ja: '🇹🇭 Typhoon (SCB 10X)', en: '🇹🇭 Typhoon (SCB 10X)' },
    baseUrl: 'https://api.opentyphoon.ai/v1',
    apiKeyEnv: 'TYPHOON_API_KEY',
    description: {
      th: 'โมเดลภาษาไทยโดย SCB 10X — Typhoon 2',
      'zh-CN': '泰国大模型 SCB 10X — Typhoon 2',
      ja: 'タイ大規模言語モデル SCB 10X — Typhoon 2',
      en: 'Thai LLM by SCB 10X — Typhoon 2',
    },
  },
  {
    id: 'openthaigpt',
    label: { th: '🇹🇭 OpenThaiGPT', 'zh-CN': '🇹🇭 OpenThaiGPT', ja: '🇹🇭 OpenThaiGPT', en: '🇹🇭 OpenThaiGPT' },
    baseUrl: 'https://api.openthaigpt.aieat.or.th/v1',
    apiKeyEnv: 'OPENTHAIGPT_API_KEY',
    description: {
      th: 'โมเดลภาษาไทย Open Source โดย NECTEC/VISTEC',
      'zh-CN': '泰国开源大模型 NECTEC/VISTEC',
      ja: 'タイのオープンソースLLM NECTEC/VISTEC',
      en: 'Thai open-source LLM by NECTEC/VISTEC',
    },
  },
];
