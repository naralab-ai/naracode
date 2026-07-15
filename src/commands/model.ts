import type { Command } from '../commands.js';
import type { Language } from '../utils/i18n.js';

export const AVAILABLE_MODELS = [
  // ── OpenAI ──
  { id: 'o3', label: 'OpenAI o3', provider: 'openai' },
  { id: 'o4-mini', label: 'OpenAI o4-mini', provider: 'openai' },
  { id: 'gpt-4.1', label: 'OpenAI GPT-4.1', provider: 'openai' },
  { id: 'gpt-4o', label: 'OpenAI GPT-4o', provider: 'openai' },
  { id: 'gpt-4o-mini', label: 'OpenAI GPT-4o-mini', provider: 'openai' },
  { id: 'gpt-4.1-nano', label: 'OpenAI GPT-4.1-nano', provider: 'openai' },

  // ── Anthropic ──
  { id: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4', provider: 'anthropic' },
  { id: 'claude-3-5-sonnet-20241022', label: 'Claude 3.5 Sonnet', provider: 'anthropic' },
  { id: 'claude-3-5-haiku-20241022', label: 'Claude 3.5 Haiku', provider: 'anthropic' },
  { id: 'claude-opus-4-20250514', label: 'Claude Opus 4', provider: 'anthropic' },

  // ── Google Gemini ──
  { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro', provider: 'google' },
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash', provider: 'google' },

  // ── DeepSeek ──
  { id: 'deepseek-chat', label: 'DeepSeek V3', provider: 'deepseek' },
  { id: 'deepseek-reasoner', label: 'DeepSeek R1', provider: 'deepseek' },

  // ── Alibaba Qwen ──
  { id: 'qwen-max', label: 'Qwen Max', provider: 'qwen' },
  { id: 'qwen-plus', label: 'Qwen Plus', provider: 'qwen' },
  { id: 'qwen-turbo', label: 'Qwen Turbo', provider: 'qwen' },

  // ── Zhipu GLM ──
  { id: 'glm-4-plus', label: 'GLM-4 Plus', provider: 'glm' },
  { id: 'glm-4-flash', label: 'GLM-4 Flash', provider: 'glm' },

  // ── MiMo (Xiaomi) ──
  { id: 'mimo-v2.5', label: 'MiMo V2.5', provider: 'mimo' },
  { id: 'mimo-v2.5-pro', label: 'MiMo V2.5 Pro', provider: 'mimo' },

  // ── 🇹🇭 Thai Models ──
  { id: 'typhoon-2', label: 'Typhoon 2 (SCB 10X)', provider: 'typhoon' },
  { id: 'openthaigpt-1.5', label: 'OpenThaiGPT 1.5', provider: 'openthaigpt' },
];

export const MODEL_IDS = AVAILABLE_MODELS.map(m => m.id);

export const modelCommand: Command = {
  name: 'model',
  aliases: ['m'],
  description: 'Show or switch the current model',
  arguments: [
    { name: 'model', description: 'Model name to switch to', required: false },
  ],
  isEnabled: () => true,
  call: async (args, context) => {
    const lang: Language = context.language;
    const requested = args.trim();

    // Group models by provider for display
    const groups: Record<string, typeof AVAILABLE_MODELS> = {};
    for (const m of AVAILABLE_MODELS) {
      if (!groups[m.provider]) groups[m.provider] = [];
      groups[m.provider].push(m);
    }
    const providerOrder = ['openai', 'anthropic', 'google', 'deepseek', 'qwen', 'glm', 'mimo', 'typhoon', 'openthaigpt'];
    const providerLabels: Record<string, Record<Language, string>> = {
      openai: { th: 'OpenAI', 'zh-CN': 'OpenAI', ja: 'OpenAI', en: 'OpenAI' },
      anthropic: { th: 'Anthropic', 'zh-CN': 'Anthropic', ja: 'Anthropic', en: 'Anthropic' },
      google: { th: 'Google Gemini', 'zh-CN': 'Google Gemini', ja: 'Google Gemini', en: 'Google Gemini' },
      deepseek: { th: 'DeepSeek', 'zh-CN': 'DeepSeek', ja: '深度求索', en: 'DeepSeek' },
      qwen: { th: 'Qwen (Alibaba)', 'zh-CN': '通义千问', ja: '通義千問', en: 'Qwen (Alibaba)' },
      glm: { th: 'GLM (Zhipu)', 'zh-CN': '智谱 GLM', ja: '智譜 GLM', en: 'GLM (Zhipu)' },
      mimo: { th: 'MiMo (Xiaomi)', 'zh-CN': 'MiMo (小米)', ja: 'MiMo (Xiaomi)', en: 'MiMo (Xiaomi)' },
      typhoon: { th: '🇹🇭 Typhoon (SCB 10X)', 'zh-CN': '🇹🇭 Typhoon (SCB 10X)', ja: '🇹🇭 Typhoon (SCB 10X)', en: '🇹🇭 Typhoon (SCB 10X)' },
      openthaigpt: { th: '🇹🇭 OpenThaiGPT', 'zh-CN': '🇹🇭 OpenThaiGPT', ja: '🇹🇭 OpenThaiGPT', en: '🇹🇭 OpenThaiGPT' },
    };

    if (!requested) {
      const lines: string[] = [
        lang === 'th' ? `โมเดลปัจจุบัน: ${context.model}` :
        lang === 'zh-CN' ? `当前模型：${context.model}` :
        lang === 'ja' ? `現在のモデル：${context.model}` :
        `Current model: ${context.model}`,
        '',
        lang === 'th' ? 'โมเดลทั้งหมด:' :
        lang === 'zh-CN' ? '可用模型：' :
        lang === 'ja' ? '利用可能なモデル：' :
        'Available models:',
        '',
      ];

      for (const p of providerOrder) {
        const group = groups[p];
        if (!group) continue;
        const label = providerLabels[p]?.[lang] ?? providerLabels[p].en;
        lines.push(`  ${label}:`);
        for (const m of group) {
          const marker = m.id === context.model ? '  * ' : '    ';
          lines.push(`${marker}${m.id}  — ${m.label}`);
        }
        lines.push('');
      }

      lines.push(
        lang === 'th' ? 'วิธีใช้: /model <ชื่อโมเดล>' :
        lang === 'zh-CN' ? '用法：/model <模型名称>' :
        lang === 'ja' ? '使い方：/model <モデル名>' :
        'Usage: /model <model-name>'
      );
      return lines.join('\n');
    }

    const match = MODEL_IDS.find(
      (m) => m === requested || m.includes(requested),
    );
    if (!match) {
      return lang === 'th' ? `ไม่รู้จักโมเดล "${requested}"` :
             lang === 'zh-CN' ? `未知模型"${requested}"。` :
             lang === 'ja' ? `不明なモデル"${requested}"。` :
             `Unknown model "${requested}".`;
    }

    return lang === 'th' ? `เปลี่ยนโมเดลเป็น: ${match}\n(เริ่มเซสชันใหม่เพื่อใช้โมเดลนี้)` :
           lang === 'zh-CN' ? `模型切换请求：${match}\n（重启会话以应用。）` :
           lang === 'ja' ? `モデル切り替えリクエスト：${match}\n（適用するにはセッションを再起動してください。）` :
           `Switched to model: ${match}\n(Restart session to apply.)`;
  },
};
