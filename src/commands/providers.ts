import type { Command } from '../commands.js';
import { PROVIDER_PRESETS } from '../constants/providers.js';

export const providersCommand: Command = {
  name: 'providers',
  aliases: ['provider', 'p'],
  description: 'Show or switch API provider',
  arguments: [
    { name: 'action', description: 'list, set <name>, or show', required: false },
    { name: 'name', description: 'Provider name', required: false },
  ],
  isEnabled: () => true,
  call: async (args, context) => {
    const lang = context.language;
    const parts = args.trim().split(/\s+/);
    const action = parts[0] || 'list';
    const name = parts.slice(1).join(' ');

    if (action === 'list' || action === 'show') {
      const lines: string[] = [
        lang === 'th' ? '📡 ผู้ให้บริการที่มี:' :
        lang === 'zh-CN' ? '📡 可用服务商：' :
        lang === 'ja' ? '📡 利用可能なプロバイダー：' :
        '📡 Available providers:',
        '',
      ];
      for (const p of PROVIDER_PRESETS) {
        const label = p.label[lang] ?? p.label['en'];
        const desc = p.description[lang] ?? p.description['en'];
        const isActive = context.baseUrl === p.baseUrl;
        lines.push(`  ${isActive ? '* ' : '  '}${p.id.padEnd(16)} ${label}`);
        lines.push(`     ${p.baseUrl}`);
        lines.push(`     ${desc}`);
        lines.push('');
      }
      return lines.join('\n');
    }

    if (action === 'set' && name) {
      const match = PROVIDER_PRESETS.find(
        (p) => p.id === name || p.label[lang]?.toLowerCase().includes(name.toLowerCase()) || p.label['en']?.toLowerCase().includes(name.toLowerCase()),
      );
      if (!match) {
        return lang === 'th' ? `ไม่พบผู้ให้บริการ "${name}"` :
               lang === 'zh-CN' ? `未找到服务商 "${name}"` :
               lang === 'ja' ? `プロバイダー "${name}" が見つかりません` :
               `Provider "${name}" not found.`;
      }
      return lang === 'th' ? `✅ เปลี่ยนเป็น ${match.label[lang] ?? match.label['en']}\n   API Key: \${${match.apiKeyEnv}} หรือ /config set apiKey <key>\n   Base URL: ${match.baseUrl}\n   เริ่มเซสชันใหม่เพื่อใช้งาน` :
             lang === 'zh-CN' ? `✅ 已切换到 ${match.label[lang] ?? match.label['en']}\n   API Key: \${${match.apiKeyEnv}} 或 /config set apiKey <key>\n   Base URL: ${match.baseUrl}\n   重启会话以应用` :
             lang === 'ja' ? `✅ ${match.label[lang] ?? match.label['en']} に切り替え\n   API Key: \${${match.apiKeyEnv}} または /config set apiKey <key>\n   Base URL: ${match.baseUrl}\n   セッションを再起動して適用` :
             `✅ Switched to ${match.label[lang] ?? match.label['en']}\n   API Key: \${${match.apiKeyEnv}} or /config set apiKey <key>\n   Base URL: ${match.baseUrl}\n   Restart session to apply.`;
    }

    return lang === 'th' ? 'วิธีใช้: /providers list, /providers set <ชื่อ>' :
           lang === 'zh-CN' ? '用法：/providers list, /providers set <名称>' :
           lang === 'ja' ? '使い方：/providers list, /providers set <名前>' :
           'Usage: /providers list, /providers set <name>';
  },
};
