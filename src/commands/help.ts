import type { Command } from '../commands.js';
import type { Language } from '../utils/i18n.js';

// Category definitions with command names
const CATEGORIES: Record<string, string[]> = {
  'common': ['help', 'clear', 'compact', 'config', 'model', 'theme', 'language', 'permissions', 'status', 'usage'],
  'development': ['diff', 'commit', 'review', 'branch', 'pr_comments', 'files', 'plan', 'tasks', 'skills'],
  'context': ['memory', 'context', 'stats', 'effort', 'fast', 'output-style', 'export'],
  'system': ['doctor', 'env', 'init', 'upgrade', 'feedback', 'issue', 'sandbox-toggle', 'vim', 'keybindings'],
  'session': ['session', 'resume', 'history', 'rename', 'copy', 'add-dir', 'mcp', 'login', 'logout', 'onboarding', 'rewind', 'share'],
  'other': ['buddy', 'cost'],
};

// Category labels by language
const CATEGORY_LABELS: Record<string, Record<Language, string>> = {
  'common': { 'zh-CN': '📋 常用', 'en': '📋 Common', 'ja': '📋 一般' },
  'development': { 'zh-CN': '🛠️ 开发', 'en': '🛠️ Development', 'ja': '🛠️ 開発' },
  'context': { 'zh-CN': '🧠 上下文', 'en': '🧠 Context', 'ja': '🧠 コンテキスト' },
  'system': { 'zh-CN': '⚙️ 系统', 'en': '⚙️ System', 'ja': '⚙️ システム' },
  'session': { 'zh-CN': '🔐 会话', 'en': '🔐 Session', 'ja': '🔐 セッション' },
  'other': { 'zh-CN': '🐱 其他', 'en': '🐱 Other', 'ja': '🐱 その他' },
};

function getCategoryLabel(category: string, lang: Language): string {
  return CATEGORY_LABELS[category]?.[lang] ?? category;
}

export const helpCommand: Command = {
  name: 'help',
  aliases: ['h', '?'],
  description: 'Show all available commands by category',
  arguments: [{ name: 'category', description: 'Show commands in a specific category', required: false }],
  isEnabled: () => true,
  call: async (args, context) => {
    const lang: Language = context.language;
    const category = args.trim().toLowerCase();

    // If a specific category is requested
    if (category) {
      const matched = Object.entries(CATEGORIES).find(([key]) =>
        key.toLowerCase().includes(category) ||
        getCategoryLabel(key, lang).toLowerCase().includes(category)
      );
      if (!matched) {
        const cats = Object.keys(CATEGORIES).map(k => `  ${getCategoryLabel(k, lang)}`).join('\n');
        return lang === 'zh-CN' ? `未找到类别。可用类别：\n${cats}` :
               lang === 'ja' ? `カテゴリが見つかりません。利用可能なカテゴリ：\n${cats}` :
               `Category not found. Available categories:\n${cats}`;
      }
      const [key, cmds] = matched;
      const label = getCategoryLabel(key, lang);
      return `${label}\n${cmds.map(c => `  /${c}`).join('\n')}`;
    }

    // Show all categories
    const lines: string[] = [
      lang === 'zh-CN' ? '可用命令：' :
      lang === 'th' ?   '利用可能なコマンド：' : lang === 'ja' ? '利用可能なコマンド：' :
      'Available Commands:',
      ''
    ];

    for (const [key, cmds] of Object.entries(CATEGORIES)) {
      const label = getCategoryLabel(key, lang);
      lines.push(`${label}`);
      lines.push(`  ${cmds.map(c => `/${c}`).join('  ')}`);
      lines.push('');
    }

    lines.push(lang === 'zh-CN' ? '按 Tab 查看常用命令' :
               lang === 'th' ?   'Tab でよく使うコマンド' : lang === 'ja' ? 'Tab でよく使うコマンド' :
               'Press Tab for common commands');
    lines.push(lang === 'zh-CN' ? '输入 /help <类别> 查看分类详情' :
               lang === 'th' ?   '/help <カテゴリ> でカテゴリ詳細を表示' : lang === 'ja' ? '/help <カテゴリ> でカテゴリ詳細を表示' :
               'Type /help <category> for category details');

    return lines.join('\n');
  },
};
